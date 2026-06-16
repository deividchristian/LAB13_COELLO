import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import Image from 'next/image';
import { FaUser, FaEnvelope, FaShieldAlt, FaKey } from 'react-icons/fa';

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/signIn');
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">Perfil de Usuario</h1>
          <p className="text-gray-500 mt-2">Gestiona tu información personal y la configuración de seguridad de tu cuenta.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700"></div>

          <div className="px-8 pb-8">
            <div className="relative flex justify-between items-end -mt-12 mb-6">
              <div className="relative h-24 w-24 rounded-full border-4 border-white shadow-md overflow-hidden flex items-center justify-center bg-gray-100">
                {session?.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt="Profile Picture"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-3xl font-bold text-gray-400">
                    {session?.user?.name?.charAt(0).toUpperCase() || 'U'}
                  </span>
                )}
              </div>
              <button className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition shadow-sm">
                <FaUser />
                Editar Perfil
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Información Personal</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Nombre Completo</label>
                    <div className="flex items-center gap-3 text-gray-900 font-medium">
                      <FaUser className="text-gray-400" />
                      {session?.user?.name || 'Usuario sin nombre'}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Correo Electrónico</label>
                    <div className="flex items-center gap-3 text-gray-900 font-medium">
                      <FaEnvelope className="text-gray-400" />
                      {session?.user?.email}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 border-b pb-2">Seguridad de la Cuenta</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-md">
                        <FaKey />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Contraseña</p>
                        <p className="text-xs text-gray-500">Última actualización hace 30 días</p>
                      </div>
                    </div>
                    <button className="text-blue-600 text-sm font-medium hover:underline">Cambiar</button>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-green-100 text-green-600 rounded-md">
                        <FaShieldAlt />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Autenticación en 2 pasos</p>
                        <p className="text-xs text-green-600 font-medium">Activada</p>
                      </div>
                    </div>
                    <button className="text-blue-600 text-sm font-medium hover:underline">Configurar</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}