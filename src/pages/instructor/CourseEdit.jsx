import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import courseService from '../../services/courseService';
import { getEmbedUrl } from '../../utils/videoUtils';


const CourseEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Estados para modales/formularios
  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'content'
  const [isModuleModalOpen, setIsModuleModalOpen] = useState(false);
  const [editingModule, setEditingModule] = useState(null);
  const [moduleForm, setModuleForm] = useState({ title: '', order: 0 });

  // Estados para lecciones
  const [isLessonModalOpen, setIsLessonModalOpen] = useState(false);
  const [activeModuleId, setActiveModuleId] = useState(null);
  const [editingLesson, setEditingLesson] = useState(null);
  const [lessonForm, setLessonForm] = useState({ title: '', content: '', videoUrl: '', order: 0 });

  useEffect(() => {
    fetchCourseData();
  }, [id]);

  const fetchCourseData = async () => {
    try {
      const courseData = await courseService.getById(id);
      setCourse(courseData.success ? courseData.data : courseData);
      
      const modulesData = await courseService.getModules(id);
      const mods = modulesData.success ? (modulesData.data || []) : (modulesData || []);
      
      // Para cada módulo, cargar sus lecciones
      const modsWithLessons = await Promise.all(mods.map(async (m) => {
        const lessonsData = await courseService.getLessons(id, m.id);
        return {
          ...m,
          lessons: lessonsData.success ? (lessonsData.data || []) : (lessonsData || [])
        };
      }));
      
      setModules(modsWithLessons);
    } catch (err) {
      setError('Error al cargar datos del curso');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    try {
      await courseService.update(id, course);
      alert('Curso actualizado con éxito');
    } catch (err) {
      alert('Error al actualizar curso');
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const result = await courseService.uploadImage(id, reader.result);
          setCourse({...course, imageUrl: result.url});
        } catch (err) {
          alert('Error al subir imagen');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleModuleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingModule) {
        await courseService.updateModule(id, editingModule.id, moduleForm);
      } else {
        await courseService.createModule(id, moduleForm);
      }
      setIsModuleModalOpen(false);
      setEditingModule(null);
      setModuleForm({ title: '', order: 0 });
      fetchCourseData();
    } catch (err) {
      alert('Error al procesar módulo');
    }
  };

  const handleLessonSubmit = async (e) => {
    e.preventDefault();
    try {
      const videoUrl = getEmbedUrl(lessonForm.videoUrl);
      const formattedLesson = {
        title: lessonForm.title,
        content: lessonForm.content,
        // Enviamos la URL en todas las variaciones posibles para asegurar que el backend la atrape
        videoUrl: videoUrl,
        VideoUrl: videoUrl,
        url: videoUrl,
        Url: videoUrl,
        video: videoUrl,
        Video: videoUrl,
        order: lessonForm.order || 0,
        moduleId: activeModuleId,
        contentType: videoUrl ? 1 : 0 // 1 = Video, 0 = Texto
      };



      if (editingLesson) {
        await courseService.updateLesson(id, activeModuleId, editingLesson.id, formattedLesson);
      } else {
        await courseService.createLesson(id, activeModuleId, formattedLesson);
      }
      setIsLessonModalOpen(false);
      setEditingLesson(null);
      setLessonForm({ title: '', content: '', videoUrl: '', order: 0 });

      fetchCourseData();
    } catch (err) {
      console.error('Error al guardar lección:', err.response?.data || err);
      const serverError = err.response?.data;
      let errorMsg = 'Error desconocido';
      
      if (serverError) {
        if (typeof serverError === 'string') errorMsg = serverError;
        else if (serverError.errors) errorMsg = Object.values(serverError.errors).flat().join(', ');
        else if (serverError.message) errorMsg = serverError.message;
        else errorMsg = JSON.stringify(serverError);
      }
      
      alert('Error al procesar lección: ' + errorMsg);
    }

  };

  const handleDeleteModule = async (moduleId) => {
    if (window.confirm('¿Eliminar este módulo y todas sus lecciones?')) {
      try {
        await courseService.deleteModule(id, moduleId);
        fetchCourseData();
      } catch (err) {
        alert('Error al eliminar módulo');
      }
    }
  };

  const handleDeleteLesson = async (moduleId, lessonId) => {
    if (window.confirm('¿Eliminar esta lección?')) {
      try {
        await courseService.deleteLesson(id, moduleId, lessonId);
        fetchCourseData();
      } catch (err) {
        alert('Error al eliminar lección');
      }
    }
  };

  if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-t-2 border-purple-500"></div></div>;

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/instructor/courses')} className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className="text-3xl font-bold text-white line-clamp-1">{course?.title}</h1>
          </div>
          <div className="flex space-x-4">
            {course?.isPublished ? (
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => courseService.publish(id).then(fetchCourseData)}
                  className="px-6 py-2.5 rounded-xl font-bold bg-green-500/20 text-green-400 border border-green-500/50 cursor-default"
                >
                  ✅ Publicado
                </button>
                <button 
                  onClick={async () => {
                    if (window.confirm('¿Despublicar este curso? Los alumnos no podrán verlo.')) {
                      try {
                        await courseService.unpublish(id);
                        fetchCourseData();
                      } catch (err) {
                        alert('Error al despublicar curso');
                      }
                    }
                  }}
                  className="px-4 py-2.5 rounded-xl font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 hover:bg-yellow-500/30 transition-all"
                  title="Despublicar curso"
                >
                  Despublicar
                </button>
              </div>
            ) : (
              <button 
                onClick={() => courseService.publish(id).then(fetchCourseData)}
                className="px-6 py-2.5 rounded-xl font-bold bg-purple-600 text-white hover:bg-purple-500 transition-all"
              >
                Publicar Curso
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 mb-8 w-fit">
          <button 
            onClick={() => setActiveTab('details')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'details' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            Detalles
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'content' ? 'bg-slate-800 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
          >
            Contenido (Módulos)
          </button>
        </div>

        {activeTab === 'details' ? (
          <div className="bg-slate-900/50 backdrop-blur-2xl p-10 rounded-5xl border border-slate-800 shadow-2xl">
            <form onSubmit={handleUpdateCourse} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Título</label>
                <input 
                  type="text" 
                  value={course?.title || ''} 
                  onChange={e => setCourse({...course, title: e.target.value})}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Descripción</label>
                <textarea 
                  value={course?.description || ''} 
                  onChange={e => setCourse({...course, description: e.target.value})}
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Precio ($)</label>
                  <input 
                    type="number" 
                    value={course?.price || 0} 
                    onChange={e => setCourse({...course, price: parseFloat(e.target.value)})}
                    className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Imagen del Curso</label>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-500"
                  />
                  {course?.imageUrl && (
                    <div className="mt-3 relative w-full h-48 rounded-2xl overflow-hidden border border-slate-700">
                      <img src={course.imageUrl} alt="Vista previa" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>
              <button type="submit" className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl border border-slate-700 transition-all">
                Guardar Cambios
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Estructura del Curso</h2>
              <button 
                onClick={() => { setEditingModule(null); setModuleForm({title: '', order: 0}); setIsModuleModalOpen(true); }}
                className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                <span>Añadir Módulo</span>
              </button>
            </div>

            {modules.map((mod, idx) => (
              <div key={mod.id} className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center text-sm font-bold text-slate-400">{idx + 1}</span>
                    <h3 className="text-xl font-bold text-white">{mod.title}</h3>
                  </div>
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => { setEditingModule(mod); setModuleForm({title: mod.title, order: mod.order}); setIsModuleModalOpen(true); }}
                      className="p-2 bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-700 transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button 
                      onClick={() => handleDeleteModule(mod.id)}
                      className="p-2 bg-slate-800 text-slate-400 hover:text-red-400 rounded-lg border border-slate-700 transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>

                {/* Lista de Lecciones */}
                <div className="pl-12 border-l border-slate-800 space-y-3">
                  {mod.lessons?.map((lesson) => (
                    <div 
                      key={lesson.id} 
                      onClick={() => { 
                        setEditingLesson(lesson); 
                        setLessonForm({
                          title: lesson.title || lesson.Title || '', 
                          content: lesson.content || lesson.Content || '', 
                          videoUrl: lesson.videoUrl || lesson.VideoUrl || lesson.url || lesson.Url || lesson.video || lesson.Video || '', 
                          order: lesson.order || lesson.Order || 0
                        }); 
                        setActiveModuleId(mod.id); 
                        setIsLessonModalOpen(true); 
                      }}

                      className="flex justify-between items-center bg-slate-800/30 p-4 rounded-2xl border border-slate-700/50 group cursor-pointer hover:bg-slate-800/50 hover:border-slate-600 transition-all"
                    >
                      <div className="flex items-center space-x-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 group-hover:text-purple-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span className="text-slate-300 font-medium group-hover:text-white transition-colors">{lesson.title}</span>
                      </div>
                      <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={(e) => { 
                            e.stopPropagation(); 
                            setEditingLesson(lesson); 
                            setLessonForm({
                              title: lesson.title || lesson.Title || '', 
                              content: lesson.content || lesson.Content || '', 
                              videoUrl: lesson.videoUrl || lesson.VideoUrl || lesson.url || lesson.Url || lesson.video || lesson.Video || '', 
                              order: lesson.order || lesson.Order || 0
                            }); 
                            setActiveModuleId(mod.id); 
                            setIsLessonModalOpen(true); 
                          }}

                          className="p-1.5 hover:text-white text-slate-500 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDeleteLesson(mod.id, lesson.id); }}
                          className="p-1.5 hover:text-red-400 text-slate-500 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        </button>
                      </div>
                    </div>
                  ))}

                  
                  <button 
                    onClick={() => { setEditingLesson(null); setLessonForm({title: '', content: '', videoUrl: '', order: 0}); setActiveModuleId(mod.id); setIsLessonModalOpen(true); }}
                    className="text-purple-400 text-sm font-bold hover:text-purple-300 transition-all flex items-center space-x-1 pt-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    <span>Añadir Lección</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Módulo */}
      {isModuleModalOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsModuleModalOpen(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-md rounded-5xl p-10 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">{editingModule ? 'Editar Módulo' : 'Nuevo Módulo'}</h2>
            <form onSubmit={handleModuleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Título del Módulo</label>
                <input 
                  type="text" 
                  value={moduleForm.title} 
                  onChange={e => setModuleForm({...moduleForm, title: e.target.value})}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  required
                />
              </div>
              <button type="submit" className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-500/20">
                {editingModule ? 'Actualizar' : 'Crear'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal Lección */}
      {isLessonModalOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsLessonModalOpen(false)}></div>
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-5xl p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold text-white mb-6">{editingLesson ? 'Editar Lección' : 'Nueva Lección'}</h2>
            <form onSubmit={handleLessonSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Título de la Lección</label>
                <input 
                  type="text" 
                  value={lessonForm.title} 
                  onChange={e => setLessonForm({...lessonForm, title: e.target.value})}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">URL del Video (opcional)</label>
                <input 
                  type="text" 
                  value={lessonForm.videoUrl} 
                  onChange={e => setLessonForm({...lessonForm, videoUrl: e.target.value})}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  placeholder="https://youtube.com/..."
                />
                {lessonForm.videoUrl && (
                  <div className="mt-4 rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-slate-900 flex items-center justify-center relative group">
                    <iframe 
                      src={getEmbedUrl(lessonForm.videoUrl)} 
                      className="w-full h-full" 
                      allowFullScreen 
                      title="Video Preview"
                    ></iframe>
                    <div className="absolute top-2 right-2 bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded text-[10px] text-slate-400 border border-slate-700 opacity-0 group-hover:opacity-100 transition-opacity">
                      Vista Previa
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Contenido de la Lección</label>
                <textarea 
                  value={lessonForm.content} 
                  onChange={e => setLessonForm({...lessonForm, content: e.target.value})}
                  rows={6}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none resize-none"
                  placeholder='Escribe el contenido de la lección. Si pegas un enlace (https://...) se mostrará como enlace al alumno.'
                />
              </div>
              <button type="submit" className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-500/20">
                {editingLesson ? 'Actualizar Lección' : 'Crear Lección'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseEdit;
