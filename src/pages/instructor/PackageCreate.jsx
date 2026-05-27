import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import packageService from '../../services/packageService';
import courseService from '../../services/courseService';

const PackageCreate = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: 0,
    discount: 0,
    imageUrl: ''
  });
  const [myCourses, setMyCourses] = useState([]);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const response = await courseService.getMyCourses();
      const courses = response.success ? response.data : response;
      setMyCourses(Array.isArray(courses) ? courses : []);
    } catch (err) {
      console.error('Error cargando cursos:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'discount' ? parseFloat(value) || 0 : value
    }));
  };

  const toggleCourse = (courseId) => {
    setSelectedCourses(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (selectedCourses.length < 2) {
      setError('Debes seleccionar al menos 2 cursos para crear un paquete');
      setLoading(false);
      return;
    }

    try {
      const response = await packageService.create({
        ...formData,
        courseIds: selectedCourses
      });
      const packageId = response.success ? response.data.id : response.id;
      alert('¡Paquete creado con éxito!');
      navigate(`/instructor/packages/edit/${packageId}`);
    } catch (err) {
      setError(err.message || 'Error al crear el paquete');
    } finally {
      setLoading(false);
    }
  };

  const totalOriginalPrice = selectedCourses.reduce((sum, id) => {
    const course = myCourses.find(c => c.id === id);
    return sum + (course?.price || 0);
  }, 0);

  return (
    <div className="min-h-screen bg-slate-950 font-['Outfit'] pt-24 pb-12 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center space-x-4 mb-10">
          <button onClick={() => navigate(-1)} className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-400 hover:text-white transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-4xl font-bold text-white">Crear Nuevo Paquete</h1>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl">
          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-2xl mb-8">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2 ml-1">Título del Paquete</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-slate-600"
                placeholder="Ej: Bundle Full Stack Developer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2 ml-1">Descripción</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-slate-600 resize-none"
                placeholder="Describe qué incluye este paquete..."
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2 ml-1">Precio del Paquete ($)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2 ml-1">Descuento (%)</label>
                <input
                  type="number"
                  name="discount"
                  value={formData.discount}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  className="w-full bg-slate-800/50 border border-slate-700 text-white px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                />
              </div>
            </div>

            {totalOriginalPrice > 0 && (
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Precio original de los cursos:</span>
                  <span className="text-slate-500 line-through">${totalOriginalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-purple-400 font-bold">Ahorro:</span>
                  <span className="text-green-400 font-bold">${(totalOriginalPrice - formData.price).toFixed(2)}</span>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-400 mb-3 ml-1">
                Selecciona los cursos del paquete ({selectedCourses.length} seleccionados)
              </label>
              <div className="space-y-3 max-h-64 overflow-y-auto bg-slate-800/30 rounded-2xl border border-slate-700 p-4">
                {myCourses.length === 0 ? (
                  <p className="text-slate-500 text-center py-4">No tienes cursos creados aún.</p>
                ) : (
                  myCourses.map(course => (
                    <label
                      key={course.id}
                      className={`flex items-center space-x-3 p-3 rounded-xl cursor-pointer transition-all ${
                        selectedCourses.includes(course.id)
                          ? 'bg-purple-500/20 border border-purple-500/50'
                          : 'bg-slate-800/50 border border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selectedCourses.includes(course.id)}
                        onChange={() => toggleCourse(course.id)}
                        className="w-4 h-4 rounded border-slate-600 text-purple-600 focus:ring-purple-500 bg-slate-700"
                      />
                      <div className="flex-1">
                        <span className="text-white font-medium">{course.title}</span>
                        <span className="text-slate-500 text-sm ml-3">${course.price}</span>
                      </div>
                    </label>
                  ))
                )}
              </div>
              {selectedCourses.length < 2 && (
                <p className="text-yellow-400 text-sm mt-2">Selecciona al menos 2 cursos</p>
              )}
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading || selectedCourses.length < 2}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold py-5 rounded-2xl shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Creando paquete...' : 'Crear Paquete'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PackageCreate;