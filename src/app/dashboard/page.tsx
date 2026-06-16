import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { FaChartLine, FaUsers, FaWallet, FaProjectDiagram } from 'react-icons/fa';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/signIn');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Panel de Control</h1>
          <p className="text-gray-500 mt-2">
            Bienvenido de nuevo, <span className="font-semibold text-blue-600">{session?.user?.name || session?.user?.email}</span>. Aquí tienes el resumen de tu cuenta.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition hover:shadow-md">
            <div>
              <p className="text-sm font-medium text-gray-500">Ingresos Totales</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">$24,500</p>
            </div>
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <FaWallet size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition hover:shadow-md">
            <div>
              <p className="text-sm font-medium text-gray-500">Usuarios Nuevos</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">+1,250</p>
            </div>
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <FaUsers size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition hover:shadow-md">
            <div>
              <p className="text-sm font-medium text-gray-500">Proyectos Activos</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">12</p>
            </div>
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <FaProjectDiagram size={24} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between transition hover:shadow-md">
            <div>
              <p className="text-sm font-medium text-gray-500">Rendimiento</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">98.5%</p>
            </div>
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <FaChartLine size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100">
            <h3 className="text-lg font-bold text-gray-900">Actividad Reciente</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                    U{item}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Usuario {item} actualizó su información</p>
                    <p className="text-xs text-gray-500">Hace {item * 2} horas</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-50 text-green-600 text-xs font-medium rounded-full border border-green-100">
                  Completado
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}