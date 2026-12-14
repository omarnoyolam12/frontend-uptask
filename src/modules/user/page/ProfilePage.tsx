import { BadgeCheck } from 'lucide-react'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { AppBreadcrumb } from '@/shared/components/AppBreadcrumb'

import {
    AvatarUploader,
    ChangePasswordForm,
    ProfileForm,
} from '../components'

export const ProfilePage = () => {
    const user = useAuthStore((state) => state.user)

    if (!user) return null

    return (
        <div className="space-y-6">
            <AppBreadcrumb />

            <div className="flex flex-col gap-8">
                {/* Encabezado de página */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div className="flex flex-col gap-1.5">
                        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                            Mi Perfil
                        </h1>
                        <p className="max-w-2xl text-sm text-muted-foreground">
                            Administra tu información personal, credenciales de
                            acceso y preferencias de seguridad en UpTask.
                        </p>
                    </div>

                    {user.isConfirmed && (
                        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-status-completed-bg px-3 py-1.5 text-xs font-medium text-status-completed-fg shadow-xs">
                            <span className="size-2 animate-pulse rounded-full bg-status-completed-dot" />
                            <BadgeCheck className="size-4" />
                            <span>Cuenta verificada</span>
                        </div>
                    )}
                </div>

                {/* Tarjeta superior del usuario */}
                <AvatarUploader user={user} />

                {/* Formularios de datos y contraseña */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
                    <ProfileForm user={user} />
                    <ChangePasswordForm />
                </div>
            </div>
        </div>
    )
}
