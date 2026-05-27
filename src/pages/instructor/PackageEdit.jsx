import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import packageService from '../../services/packageService';
import courseService from '../../services/courseService';

const PackageEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState(null);
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    discount: 0,
    imageUrl: ''
  });

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const packageData = await packageService.getById(id);
      const data = packageData.success ? packageData.data : packageData;
      setPkg(data);
      setFormData({
        title: data.title || '',
        description: data.description || '',
        price: data.price || 0,
        discount: data.discount || 0,
        imageUrl: data.imageUrl || ''
      });

      const coursesResponse = await courseService.getMyCourses();
      const courses = coursesResponse.success ? coursesResponse.data : coursesResponse;
      setMyCourses(Array.isArray(courses) ? courses : []);
    } catch (err) {
      setError('Error al cargar datos del paquete');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'discount' ? parseFloat(value) || 0 : value
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await packageService.update(id, formData);
      alert('Paquete actualizado con éxito');
      fetchData();
    } catch (err) {
      alert('Error al actualizar paquete');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const result = await packageService.uploadImage(id, reader.result);
          setPkg(prev => ({ ...prev, imageUrl: result.url }));
          setFormData(prev => ({ ...prev, imageUrl: result.url }));
        } catch (err) {
          alert('Error al subir imagen');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCourse = async (courseId) => {
    try {
      await packageService.addCourse(id, courseId);
      fetchData();
    } catch (err) {
      alert(err.response?.data || 'Error al agregar curso');
    }
  };

  const handleRemoveCourse = async (courseId) => {
    if (window.confirm('¿Quitar este curso del paquete?')) {
      try {
        await packageService.removeCourse(id, courseId);
        fetchData();
      } catch (err) {
        alert('Error al quitar curso');
      }
    }
  };

  const handlePublish = async () => {
    try {
      await packageService.publish(id);
      setPkg(prev => ({ ...prev, isPublished: true }));
    } catch (err) {
      const msg = err.response?.data || 'Error al publicar. Necesitas al menos 2 cursos.';
      alert(typeof msg === 'string' ? msg : 'Error al publicar');
    }
  };

  const handleUnpublish = async () => {
    if (window.confirm('¿Despublicar este paquete?')) {
      try {
        await packageService.unpublish(id);
        setPkg(prev => ({ ...prev, isPublished: false }));
      } catch (err) {
        alert('Error al despublicar');
      }
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Eliminar este paquete permanentemente?')) {
      try {
        await packageService.delete(id);
        navigate('/instructor/packages');
      } catch (err) {
        alert('Error al eliminar');
      }
    }
  };

  const availableCourses = myCourses.filter(c =>
    !pkg?.courses?.some(pc => pc.id === c.id)
  );

  const totalOriginalPrice = pkg?.courses?.reduce((sum, c) => sum + (c.price || 0), 0) || 0;

  if (loading) return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate(-1)} className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-3xl font-bold text-white">{pkg?.title}</h1>
          </div>
          <div className="flex space-x-3">
            {pkg?.isPublished ? (
              <button onClick={handleUnpublish} className="px-6 py-2.5 rounded-xl font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/50">
                Despublicar
              </button>
            ) : (
              <button onClick={handlePublish} className="px-6 py-2.5 rounded-xl font-bold bg-green-500/20 text-green-400 border border-green-500/50">
                Publicar
              </button>
            )}
            <button onClick={handleDelete} className="p-2.5 bg-slate-800 text-slate-400 hover:text-red-400 rounded-xl border border-slate-700 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex space-x-1 bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 mb-8 w-fit">
          <button className="px-8 py-3 rounded-xl font-bold bg-slate-800 text-white shadow-lg">Detalles</button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Formulario de detalles */}
          <div className="bg-slate-900/50 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">Información del Paquete</h2>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Título</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Descripción</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Precio ($)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Descuento (%)</label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Imagen</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:ring-2 focus:ring-purple-500/50 outline-none file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-500"
                />
                {formData.imageUrl && (
                  <div className="mt-3 w-full h-32 rounded-xl overflow-hidden border border-slate-700">
                    <img src={formData.imageUrl} alt="Vista previa" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <button type="submit" disabled={saving} className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-2xl border border-slate-700 transition-all disabled:opacity-50">
                {saving ? 'Guardando...' : 'Guardar Cambios'}
              </button>
            </form>
          </div>

          {/* Cursos del paquete */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4">Cursos del Paquete ({pkg?.courses?.length || 0})</h2>
              {pkg?.courses?.length > 0 && (
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Precio original:</span>
                    <span className="text-slate-500 line-through">${totalOriginalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-purple-400 font-bold">Precio paquete:</span>
                    <span className="text-white font-bold">${pkg.price}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-green-400 font-bold">Ahorro:</span>
                    <span className="text-green-400 font-bold">${(totalOriginalPrice - pkg.price).toFixed(2)}</span>
                  </div>
                </div>
              )}
              <div className="space-y-3">
                {pkg?.courses?.map(course => (
                  <div key={course.id} className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                    <div className="flex items-center space-x-3">
                      {course.imageUrl ? (
                        <img src={course.imageUrl} alt={course.title} className="w-12 h-8 object-cover rounded-lg" />
                      ) : (
                        <div className="w-12 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-xs">📚</div>
                      )}
                      <div>
                        <span className="text-white font-medium text-sm">{course.title}</span>
                        <span className="text-slate-500 text-xs ml-2">${course.price}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveCourse(course.id)}
                      className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Agregar cursos */}
            <div className="bg-slate-900/50 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl">
              <h2 className="text-xl font-bold text-white mb-4">Agregar Cursos</h2>
              {availableCourses.length === 0 ? (
                <p className="text-slate-500 text-sm">No hay cursos disponibles para agregar.</p>
              ) : (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {availableCourses.map(course => (
                    <div key={course.id} className="flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                      <div className="flex items-center space-x-3">
                        {course.imageUrl ? (
                          <img src={course.imageUrl} alt={course.title} className="w-12 h-8 object-cover rounded-lg" />
                        ) : (
                          <div className="w-12 h-8 bg-slate-700 rounded-lg flex items-center justify-center text-xs">📚</div>
                        )}
                        <div>
                          <span className="text-white font-medium text-sm">{course.title}</span>
                          <span className="text-slate-500 text-xs ml-2">${course.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleAddCourse(course.id)}
                        className="p-1.5 bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 rounded-lg transition-colors"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageEdit;