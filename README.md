# Empleos Jalpan · Personal Listo de Temporada

Plataforma para vincular a personas de la región, capacitadas antes de la temporada alta, con negocios de Jalpan de Serra (Querétaro). Proyecto integrador de Desarrollo de Nuevos Productos, UTSJR.

**Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS v4 · Motion (animaciones) · Lucide (iconos) · Supabase (Postgres + Auth) · Vercel.

## Páginas

| Ruta | Para quién | Qué hace |
|---|---|---|
| `/` | Todos | Portada: problema, cómo funciona, competencia, cronograma, preguntas frecuentes y cifras en vivo |
| `/solicitar` | Negocios | Calculadora de costo, fichas anónimas de candidatos y envío de solicitud |
| `/registro` | Personas candidatas | Registro con puestos, disponibilidad y experiencia |
| `/admin` | Equipo | Inicio de sesión; gestión de solicitudes, candidatos y colocaciones; exportar CSV |
| `/privacidad` | Todos | Borrador de aviso de privacidad |

Sin variables de entorno, el sitio funciona en **modo demostración**: guarda los datos en el navegador (localStorage) y `/admin` abre sin contraseña.

## Puesta en marcha

### 1. Supabase
1. Crea un proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor**, pega y ejecuta [`supabase/schema.sql`](supabase/schema.sql) (tablas, funciones y políticas RLS).
3. En **Authentication → Users → Add user**, crea el usuario del equipo (correo y contraseña).
4. En **SQL Editor**, conviértelo en administrador:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'tu-correo@ejemplo.com'
   on conflict do nothing;
   ```
5. Copia la **Project URL** y la **anon public key** (Project Settings → API).

### 2. Vercel
1. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repositorio `EmpleosJalpan` de GitHub (detecta Next.js solo).
2. En **Environment Variables** agrega:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. **Deploy**. Cada `git push` a `main` vuelve a desplegar automáticamente.

### 3. Desarrollo local
```bash
npm install
cp .env.example .env.local   # y llena los valores
npm run dev                  # http://localhost:3000
```

## Seguridad

- La clave `anon` es pública por diseño; los datos se protegen con **Row Level Security**.
- El público solo puede **insertar** solicitudes y registros; no puede leer datos de nadie.
- Las fichas que ven los negocios salen de la función `fichas_publicas`, que no expone nombre ni teléfono.
- Solo los usuarios en la tabla `admins` pueden leer y modificar datos.

## Flujo de trabajo del equipo

1. Llega un registro → se llama a la persona, se verifican referencias → **En curso**.
2. Completa el curso → marcar **Curso** y estado **Listo** (su ficha anónima aparece en `/solicitar`).
3. Llega una solicitud → **Proponer** candidatos (pasa a *En proceso*).
4. Seguimiento de la colocación: *Propuesto → Contratado → Cumplió 1.ª semana → Pagado* (o *Reemplazo*).
