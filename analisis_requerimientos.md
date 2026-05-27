# Análisis y Requerimientos - Tecno Academy Reloaded

## 1. Información General del Proyecto

**Nombre:** Tecno Academy Reloaded  
**Rubro:** Educación / EdTech  
**Tipo:** Plataforma de Aprendizaje con Proyectos Reales  
**Mercado Objetivo:** Latinoamérica (enfoque en español)  
**Descripción:** Plataforma de academia online donde instructores pueden crear cursos, generar certificados automáticos y realizar seguimiento del progreso de los alumnos.

---

## 2. Objetivos del Proyecto

### 2.1 Objetivo Principal
Crear una plataforma simple de aprendizaje online para instructores de programación con interfaz en español, moderna y responsiva.

### 2.2 Objetivos Específicos
- Facilitar la creación y gestión de contenido educativo en múltiples formatos
- Automatizar la generación de certificados al completar cursos
- Proporcionar herramientas de seguimiento y comunicación entre instructores y alumnos
- Implementar un sistema de monetización para cursos de pago
- Permitir la creación de paquetes de cursos que ofrezcan valor agregado y descuentos

---

## 3. Público Objetivo

- Instructores de programación independientes
- Academias online
- Bootcamps de tecnología
- Empresas que capacitan empleados
- Alumnos de habla hispana en Latinoamérica

---

## 4. Actores y Roles del Sistema

### 4.1 Administrador
- Gestión completa de la plataforma
- Gestión de usuarios (instructores y alumnos)
- Supervisión de todos los cursos y transacciones
- Configuración del sistema

### 4.2 Instructor
- Creación y gestión de cursos
- Gestión de módulos y lecciones
- Moderación de foros de discusión
- Visualización de métricas (alumnos inscritos, ingresos, cursos populares)
- Respuesta a preguntas de alumnos

### 4.3 Alumno
- Búsqueda y exploración de cursos
- Inscripción a cursos (gratuitos o de pago)
- Seguimiento de progreso personal
- Participación en foros de discusión
- Obtención de certificados al completar cursos

---

## 5. Requerimientos Funcionales

### 5.1 Módulo de Autenticación y Autorización

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-001 | El sistema debe permitir registro de usuarios con email y contraseña | Alta |
| RF-002 | El sistema debe permitir inicio de sesión con email y contraseña | Alta |
| RF-003 | El sistema debe implementar autenticación basada en JWT | Alta |
| RF-004 | El sistema debe encriptar contraseñas usando BCrypt | Alta |
| RF-005 | El sistema debe gestionar 3 roles: Administrador, Instructor y Alumno | Alta |
| RF-006 | El sistema debe permitir cierre de sesión | Alta |
| RF-007 | El sistema debe permitir recuperación de contraseña | Media |
| RF-008 | El sistema debe validar permisos según el rol del usuario | Alta |

### 5.2 Módulo de Gestión de Cursos

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-009 | El sistema debe permitir a los instructores crear nuevos cursos | Alta |
| RF-010 | El sistema debe permitir editar información del curso (título, descripción, imagen, precio) | Alta |
| RF-011 | El sistema debe permitir organizar cursos en módulos | Alta |
| RF-012 | El sistema debe permitir crear lecciones dentro de cada módulo | Alta |
| RF-013 | El sistema debe soportar contenido de video en las lecciones | Alta |
| RF-014 | El sistema debe soportar contenido de texto en las lecciones | Alta |
| RF-015 | El sistema debe soportar bloques de código en las lecciones | Alta |
| RF-016 | El sistema debe permitir publicar/despublicar cursos | Alta |
| RF-017 | El sistema debe permitir eliminar cursos | Media |
| RF-018 | El sistema debe mostrar una página pública del curso con descripción, temario y botón de inscripción | Alta |

### 5.3 Módulo de Paquetes de Cursos

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-019 | El sistema debe permitir a los instructores crear paquetes con 2 o más cursos | Alta |
| RF-020 | El sistema debe permitir definir un precio especial para el paquete con descuento respecto a la compra individual | Alta |
| RF-021 | El paquete debe mostrar la lista de cursos incluidos con sus descripciones | Alta |
| RF-022 | El sistema debe permitir editar la composición del paquete (agregar/quitar cursos) | Alta |
| RF-023 | El sistema debe permitir publicar/despublicar paquetes | Alta |
| RF-024 | El sistema debe mostrar una página pública del paquete con descripción, cursos incluidos y botón de compra | Alta |
| RF-025 | El sistema debe permitir eliminar paquetes | Media |
| RF-026 | El sistema debe validar que un paquete tenga al menos 2 cursos antes de publicarse | Alta |
| RF-027 | El sistema debe permitir inscribirse a todos los cursos del paquete al realizar la compra | Alta |
| RF-028 | El sistema debe calcular automáticamente el ahorro del paquete comparado con la compra individual | Media |
| RF-029 | El sistema debe permitir al alumno ver su progreso de cada curso dentro del paquete | Alta |

### 5.4 Módulo de Inscripción y Pagos

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-030 | El sistema debe permitir a los alumnos inscribirse en cursos gratuitos | Alta |
| RF-031 | El sistema debe integrar una pasarela de pagos para cursos de pago | Alta |
| RF-032 | El sistema debe procesar pagos de forma segura | Alta |
| RF-033 | El sistema debe generar comprobantes de pago | Media |
| RF-034 | El sistema debe permitir acceso al curso solo después de confirmar el pago | Alta |
| RF-035 | El sistema debe permitir reembolsos según políticas definidas | Baja |
| RF-036 | El sistema debe permitir la compra de paquetes con un solo pago | Alta |
| RF-037 | El sistema debe generar un comprobante de pago único por la compra del paquete | Alta |

### 5.5 Módulo de Seguimiento de Progreso

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-038 | El sistema debe registrar el avance del alumno por cada curso | Alta |
| RF-039 | El sistema debe marcar lecciones como completadas | Alta |
| RF-040 | El sistema debe mostrar el porcentaje de progreso del curso | Alta |
| RF-041 | El sistema debe permitir reanudar el curso desde la última lección vista | Media |
| RF-042 | El sistema debe detectar cuando un alumno completa todos los módulos del curso | Alta |
| RF-043 | El sistema debe mostrar el progreso global del alumno en los cursos de un paquete | Media |

### 5.6 Módulo de Certificados

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-044 | El sistema debe generar automáticamente un certificado al completar un curso | Alta |
| RF-045 | El certificado debe incluir: nombre del alumno, nombre del curso, fecha de finalización | Alta |
| RF-046 | El certificado debe ser descargable en formato PDF | Alta |
| RF-047 | El certificado debe tener un código de verificación único | Media |
| RF-048 | El sistema debe permitir al alumno ver su historial de certificados | Media |
| RF-049 | El sistema debe generar un certificado especial al completar todos los cursos de un paquete | Media |

### 5.7 Módulo de Foros de Discusión

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-050 | El sistema debe habilitar un foro de discusión por cada curso | Alta |
| RF-051 | El sistema debe permitir a los alumnos crear nuevas publicaciones en el foro | Alta |
| RF-052 | El sistema debe permitir responder a publicaciones existentes | Alta |
| RF-053 | El sistema debe permitir al instructor moderar el foro de su curso | Alta |
| RF-054 | El sistema debe permitir marcar respuestas como solucionadas | Media |
| RF-055 | El sistema debe soportar formato de texto y código en las publicaciones del foro | Media |

### 5.8 Módulo de Dashboard y Reportes

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-056 | El sistema debe mostrar un dashboard para instructores con métricas clave | Alta |
| RF-057 | El dashboard debe mostrar cantidad de cursos creados | Alta |
| RF-058 | El dashboard debe mostrar cantidad de alumnos inscritos | Alta |
| RF-059 | El dashboard debe mostrar ingresos generados | Alta |
| RF-060 | El dashboard debe mostrar los cursos más populares | Alta |
| RF-061 | El dashboard debe mostrar métricas de paquetes creados y vendidos | Alta |
| RF-062 | El sistema debe tener un dashboard administrativo con vista global | Media |
| RF-063 | El sistema debe mostrar un dashboard para alumnos con sus cursos, paquetes y progreso | Media |

### 5.9 Módulo de Interfaz de Usuario

| ID | Requerimiento | Prioridad |
|----|---------------|-----------|
| RF-064 | El sistema debe tener una interfaz completamente en español | Alta |
| RF-065 | El sistema debe ser responsivo (compatible con desktop, tablet y móvil) | Alta |
| RF-066 | El sistema debe tener navegación mediante sidebar | Alta |
| RF-067 | El sistema debe tener un diseño moderno y profesional | Alta |
| RF-068 | El sistema debe tener una página de inicio pública con cursos y paquetes destacados | Alta |
| RF-069 | El sistema debe tener una sección pública para explorar y comprar paquetes | Alta |

---

## 6. Requerimientos No Funcionales

### 6.1 Rendimiento

| ID | Requerimiento |
|----|---------------|
| RNF-001 | El tiempo de carga de páginas no debe exceder los 3 segundos |
| RNF-002 | El sistema debe soportar al menos 1000 usuarios concurrentes |
| RNF-003 | Las APIs deben responder en menos de 500ms en el 95% de los casos |
| RNF-004 | Los videos deben cargar mediante streaming adaptativo |

### 6.2 Seguridad

| ID | Requerimiento |
|----|---------------|
| RNF-005 | Todas las comunicaciones deben usar HTTPS |
| RNF-006 | Los tokens JWT deben expirar después de un tiempo configurable |
| RNF-007 | Las contraseñas deben encriptarse con BCrypt (mínimo 10 rounds) |
| RNF-008 | El sistema debe protegerse contra ataques XSS y CSRF |
| RNF-009 | Los datos sensibles deben encriptarse en la base de datos |
| RNF-010 | El sistema debe implementar rate limiting para prevenir abuso |

### 6.3 Usabilidad

| ID | Requerimiento |
|----|---------------|
| RNF-011 | La interfaz debe ser intuitiva y requerir mínimo entrenamiento |
| RNF-012 | El sistema debe proporcionar mensajes de error claros y amigables |
| RNF-013 | El sistema debe ser accesible (cumplir con WCAG 2.1 nivel AA) |
| RNF-014 | El sistema debe soportar los navegadores Chrome, Firefox, Safari y Edge (últimas 2 versiones) |

### 6.4 Disponibilidad y Confiabilidad

| ID | Requerimiento |
|----|---------------|
| RNF-015 | El sistema debe tener un uptime del 99.5% |
| RNF-016 | El sistema debe realizar backups automáticos de la base de datos |
| RNF-017 | El sistema debe tener mecanismo de recuperación ante fallos |

### 6.5 Mantenibilidad

| ID | Requerimiento |
|----|---------------|
| RNF-018 | El código debe seguir las convenciones y mejores prácticas de cada tecnología |
| RNF-019 | El sistema debe tener documentación técnica actualizada |
| RNF-020 | El sistema debe tener cobertura de pruebas superior al 70% |

---

## 7. Arquitectura del Sistema

### 7.1 Stack Tecnológico

| Capa | Tecnología |
|------|------------|
| **Frontend** | React (JavaScript/TypeScript) |
| **Backend** | .NET (API REST) |
| **Base de Datos** | SQL Server |
| **Almacenamiento Externo** | Cloudinary (imágenes y videos) |
| **Autenticación** | JWT (JSON Web Tokens) |
| **Encriptación** | BCrypt |

### 7.2 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                   FRONTEND (React)                   │
│  ┌───────────┐  ┌───────────┐  ┌─────────────────┐  │
│  │  Páginas  │  │Componentes│  │  Estado Global  │  │
│  │   Públicas│  │   Reusables│  │  (Context/Redux)│  │
│  └───────────┘  └───────────┘  └─────────────────┘  │
└────────────────────────┬────────────────────────────┘
                         │ HTTPS / REST API
┌────────────────────────▼────────────────────────────┐
│                BACKEND (.NET API REST)               │
│  ┌───────────┐  ┌───────────┐  ┌─────────────────┐  │
│  │Controllers│  │ Services  │  │   Repositories  │  │
│  └───────────┘  └───────────┘  └─────────────────┘  │
│  ┌──────────────────────────────────────────────┐   │
│  │        Autenticación JWT + BCrypt            │   │
│  └──────────────────────────────────────────────┘   │
└──────────┬──────────────────────┬───────────────────┘
           │                      │
┌──────────▼──────────┐  ┌────────▼──────────────────┐
│   SQL Server        │  │     Cloudinary API         │
│   (Base de Datos)   │  │  (Almacenamiento Media)    │
└─────────────────────┘  └───────────────────────────┘
```

### 7.3 Estructura Sugerida de la Base de Datos

**Tablas principales:**

- **Usuarios:** id, nombre, email, password_hash, rol, fecha_registro, estado
- **Cursos:** id, instructor_id, título, descripción, imagen, precio, estado, fecha_creación, fecha_publicación
- **Módulos:** id, curso_id, título, orden
- **Lecciones:** id, modulo_id, título, tipo_contenido (video/texto/código), contenido, orden, duración
- **Paquetes:** id, instructor_id, título, descripción, imagen, precio, descuento_porcentaje, estado, fecha_creación, fecha_publicación
- **Paquete_Cursos:** id, paquete_id, curso_id, orden
- **Inscripciones:** id, alumno_id, curso_id, fecha_inscripción, estado_pago, monto_pagado, origen_compra (individual/paquete)
- **Progreso:** id, inscripcion_id, lección_id, completado, fecha_completado
- **Certificados:** id, alumno_id, curso_id, codigo_verificacion, fecha_emisión, url_pdf, tipo (curso/paquete)
- **Foro_Publicaciones:** id, curso_id, autor_id, título, contenido, fecha_creación, padre_id (para respuestas)
- **Transacciones:** id, alumno_id, curso_id (nullable), paquete_id (nullable), monto, estado, fecha, referencia_pasarela, tipo_compra (individual/paquete)

### 7.4 Diagrama Entidad-Relación (Mermaid)

```mermaid
erDiagram
    USUARIOS {
        int id PK
        string nombre
        string email
        string password_hash
        string rol
        datetime fecha_registro
        boolean estado
    }

    CURSOS {
        int id PK
        int instructor_id FK
        string titulo
        text descripcion
        string imagen
        decimal precio
        string estado
        datetime fecha_creacion
        datetime fecha_publicacion
    }

    MODULOS {
        int id PK
        int curso_id FK
        string titulo
        int orden
    }

    LECCIONES {
        int id PK
        int modulo_id FK
        string titulo
        string tipo_contenido
        text contenido
        int orden
        int duracion
    }

    PAQUETES {
        int id PK
        int instructor_id FK
        string titulo
        text descripcion
        string imagen
        decimal precio
        decimal descuento_porcentaje
        string estado
        datetime fecha_creacion
        datetime fecha_publicacion
    }

    PAQUETE_CURSOS {
        int id PK
        int paquete_id FK
        int curso_id FK
        int orden
    }

    INSCRIPCIONES {
        int id PK
        int alumno_id FK
        int curso_id FK
        datetime fecha_inscripcion
        string estado_pago
        decimal monto_pagado
        string origen_compra
    }

    PROGRESO {
        int id PK
        int inscripcion_id FK
        int leccion_id FK
        boolean completado
        datetime fecha_completado
    }

    CERTIFICADOS {
        int id PK
        int alumno_id FK
        int curso_id FK
        string codigo_verificacion
        datetime fecha_emision
        string url_pdf
        string tipo
    }

    FORO_PUBLICACIONES {
        int id PK
        int curso_id FK
        int autor_id FK
        string titulo
        text contenido
        datetime fecha_creacion
        int padre_id
    }

    TRANSACCIONES {
        int id PK
        int alumno_id FK
        int curso_id FK
        int paquete_id FK
        decimal monto
        string estado
        datetime fecha
        string referencia_pasarela
        string tipo_compra
    }

    %% Relaciones
    USUARIOS ||--o{ CURSOS : "crea"
    USUARIOS ||--o{ PAQUETES : "crea"
    USUARIOS ||--o{ INSCRIPCIONES : "se inscribe"
    USUARIOS ||--o{ CERTIFICADOS : "obtiene"
    USUARIOS ||--o{ FORO_PUBLICACIONES : "publica"
    USUARIOS ||--o{ TRANSACCIONES : "realiza"
    
    CURSOS ||--o{ MODULOS : "contiene"
    MODULOS ||--o{ LECCIONES : "contiene"
    
    CURSOS ||--o{ PAQUETE_CURSOS : "pertenece a"
    PAQUETES ||--o{ PAQUETE_CURSOS : "incluye"
    
    CURSOS ||--o{ INSCRIPCIONES : "tiene"
    INSCRIPCIONES ||--o{ PROGRESO : "registra"
    LECCIONES ||--o{ PROGRESO : "marcada en"
    
    CURSOS ||--o{ CERTIFICADOS : "genera"
    
    CURSOS ||--o{ FORO_PUBLICACIONES : "tiene"
    
    CURSOS ||--o{ TRANSACCIONES : "asociada a"
    PAQUETES ||--o{ TRANSACCIONES : "asociada a"
    
    FORO_PUBLICACIONES ||--o{ FORO_PUBLICACIONES : "responde"
```

**Descripción de relaciones:**

1. **USUARIOS → CURSOS**: Un usuario (instructor) puede crear múltiples cursos
2. **USUARIOS → PAQUETES**: Un usuario (instructor) puede crear múltiples paquetes
3. **CURSOS → MODULOS → LECCIONES**: Jerarquía de contenido del curso
4. **PAQUETES ↔ CURSOS**: Relación muchos a muchos a través de PAQUETE_CURSOS
5. **USUARIOS → INSCRIPCIONES → CURSOS**: Un alumno se inscribe en cursos
6. **INSCRIPCIONES → PROGRESO ← LECCIONES**: Seguimiento de lecciones completadas
7. **USUARIOS → CERTIFICADOS ← CURSOS**: Certificados emitidos por curso completado
8. **USUARIOS → FORO_PUBLICACIONES ← CURSOS**: Publicaciones en el foro de cada curso
9. **USUARIOS → TRANSACCIONES ← CURSOS/PAQUETES**: Registro de pagos individuales o de paquetes
10. **FORO_PUBLICACIONES → FORO_PUBLICACIONES**: Respuestas anidadas (padre_id)

---

## 8. Integraciones Externas

### 8.1 Cloudinary
- **Propósito:** Almacenamiento y entrega de imágenes y videos
- **Funcionalidades:**
  - Subida de videos para lecciones
  - Subida de imágenes para portadas de cursos
  - Optimización automática de contenido multimedia
  - Streaming de video

### 8.2 Pasarela de Pagos (a definir)
- **Propósito:** Procesar pagos de cursos de pago
- **Opciones sugeridas:**
  - MercadoPago (recomendado para mercado latino)
  - Stripe
  - PayPal
- **Funcionalidades requeridas:**
  - Procesamiento de pagos con tarjeta de crédito/débito
  - Generación de comprobantes
  - Manejo de reembolsos
  - Webhooks para notificaciones de pago

---

## 9. Estructura del Proyecto

### 9.1 Frontend (React)

```
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── courses/
│   │   ├── packages/
│   │   ├── auth/
│   │   ├── forum/
│   │   ├── certificates/
│   │   └── payment/
│   ├── pages/
│   │   ├── public/
│   │   ├── student/
│   │   ├── instructor/
│   │   └── admin/
│   ├── context/ (o store/)
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── styles/
│   └── routes/
└── package.json
```

### 9.2 Backend (.NET API)

```
backend/
├── src/
│   ├── Controllers/
│   ├── Services/
│   ├── Repositories/
│   ├── Models/
│   │   ├── Entities/
│   │   └── DTOs/
│   ├── Mappings/
│   ├── Middleware/
│   ├── Helpers/
│   └── Configuration/
├── tests/
│   ├── Unit/
│   └── Integration/
└── .csproj
```

---

## 10. Endpoints Principales de la API

### Autenticación
- `POST /api/auth/register` - Registro de usuario
- `POST /api/auth/login` - Inicio de sesión
- `POST /api/auth/logout` - Cierre de sesión
- `POST /api/auth/forgot-password` - Recuperación de contraseña

### Cursos
- `GET /api/courses` - Listar cursos públicos
- `GET /api/courses/{id}` - Obtener detalle de curso
- `POST /api/courses` - Crear curso (Instructor)
- `PUT /api/courses/{id}` - Actualizar curso (Instructor)
- `DELETE /api/courses/{id}` - Eliminar curso (Instructor/Admin)

### Paquetes de Cursos
- `GET /api/packages` - Listar paquetes públicos
- `GET /api/packages/{id}` - Obtener detalle de paquete
- `POST /api/packages` - Crear paquete (Instructor)
- `PUT /api/packages/{id}` - Actualizar paquete (Instructor)
- `DELETE /api/packages/{id}` - Eliminar paquete (Instructor/Admin)
- `POST /api/packages/{id}/courses` - Agregar curso a paquete
- `DELETE /api/packages/{packageId}/courses/{courseId}` - Remover curso de paquete

### Módulos y Lecciones
- `POST /api/courses/{courseId}/modules` - Crear módulo
- `PUT /api/modules/{moduleId}` - Actualizar módulo
- `POST /api/modules/{moduleId}/lessons` - Crear lección
- `PUT /api/lessons/{lessonId}` - Actualizar lección
- `DELETE /api/lessons/{lessonId}` - Eliminar lección

### Inscripciones y Pagos
- `POST /api/enrollments` - Inscribirse a un curso
- `POST /api/enrollments/package` - Inscribirse a todos los cursos de un paquete
- `GET /api/enrollments` - Listar mis inscripciones
- `GET /api/enrollments/package/{packageId}` - Listar inscripciones de un paquete
- `POST /api/payments/initiate` - Iniciar proceso de pago
- `POST /api/payments/initiate/package` - Iniciar proceso de pago para paquete
- `POST /api/payments/webhook` - Webhook de pasarela de pagos

### Progreso
- `GET /api/progress/{enrollmentId}` - Obtener progreso
- `POST /api/progress/complete-lesson` - Marcar lección como completada

### Certificados
- `GET /api/certificates` - Listar mis certificados
- `GET /api/certificates/{id}` - Obtener certificado
- `GET /api/certificates/{id}/download` - Descargar PDF

### Foros
- `GET /api/courses/{courseId}/forum` - Obtener publicaciones del foro
- `POST /api/courses/{courseId}/forum` - Crear publicación
- `PUT /api/forum/{postId}` - Actualizar publicación
- `DELETE /api/forum/{postId}` - Eliminar publicación
- `POST /api/forum/{postId}/reply` - Responder a publicación

### Dashboard
- `GET /api/instructor/dashboard` - Métricas del instructor
- `GET /api/student/dashboard` - Métricas del alumno
- `GET /api/admin/dashboard` - Métricas del administrador

---

## 11. Consideraciones de Desarrollo

### 11.1 Frontend
- Usar React con TypeScript para mayor robustez
- Implementar React Context o Redux para gestión de estado global
- Usar React Router para navegación
- Implementar lazy loading para optimización
- Usar bibliotecas como React Player para videos
- Implementar formularios con validación (React Hook Form o Formik)
- Usar Axios para comunicación con API

### 11.2 Backend
- Usar arquitectura limpia (Clean Architecture)
- Implementar patrón Repository para acceso a datos
- Usar Entity Framework Core como ORM
- Implementar validación de modelos
- Usar AutoMapper para mapeo de DTOs
- Implementar logging con Serilog
- Configurar CORS correctamente
- Implementar documentación con Swagger

### 11.3 Base de Datos
- Usar migraciones de Entity Framework Core
- Implementar seed data para roles y datos iniciales
- Usar índices para optimizar consultas frecuentes
- Implementar transacciones para operaciones críticas

---

## 12. Plan de Pruebas

### 12.1 Pruebas Unitarias
- Servicios de negocio
- Repositorios
- Helpers y utilidades
- Cobertura mínima: 70%

### 12.2 Pruebas de Integración
- Endpoints de API
- Integración con base de datos
- Integración con servicios externos

### 12.3 Pruebas End-to-End (E2E)
- Flujos de autenticación
- Creación de cursos
- Inscripción y pago
- Seguimiento de progreso
- Generación de certificados

### 12.4 Pruebas de Seguridad
- Autenticación y autorización
- Validación de inputs
- Protección contra inyección SQL
- Pruebas XSS y CSRF

---

## 13. Criterios de Aceptación

### MVP (Producto Mínimo Viable)
- [ ] Registro y autenticación de usuarios
- [ ] Creación de cursos con módulos y lecciones (texto y video)
- [ ] Inscripción a cursos gratuitos
- [ ] Seguimiento de progreso básico
- [ ] Generación de certificados
- [ ] Foros de discusión por curso
- [ ] Dashboard básico del instructor
- [ ] Interfaz responsiva en español

### Versión Completa
- [ ] Integración con pasarela de pagos
- [ ] Creación y gestión de paquetes de 2 o más cursos
- [ ] Compra de paquetes con pasarela de pagos
- [ ] Dashboard completo con métricas avanzadas (incluyendo métricas de paquetes)
- [ ] Certificados personalizables (incluyendo certificados de paquetes)
- [ ] Bloques de código con resaltado de sintaxis
- [ ] Búsqueda y filtrado de cursos y paquetes
- [ ] Notificaciones por email
- [ ] Dashboard administrativo
- [ ] Sistema de valoraciones y reseñas
- [ ] Página pública para explorar y comprar paquetes

---

## 14. Riesgos y Mitigación

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Complejidad en integración de pagos | Media | Alto | Usar SDKs oficiales y documentación de la pasarela elegida |
| Rendimiento con videos de gran tamaño | Media | Medio | Usar Cloudinary con streaming adaptativo y CDN |
| Seguridad de datos de pago | Baja | Alto | Delegar procesamiento a pasarela certificada PCI DSS |
| Escalabilidad de la plataforma | Media | Alto | Diseñar con arquitectura escalable desde el inicio |
| Adopción por parte de instructores | Media | Medio | Enfocarse en UX/UI intuitiva y documentación clara |

---

## 15. Entregables

1. Documento de análisis y requerimientos (este documento)
2. Diseño de base de datos (diagrama ER)
3. Prototipos de interfaz de usuario (wireframes/mockups)
4. Código fuente del frontend (React)
5. Código fuente del backend (.NET API)
6. Scripts de base de datos y migraciones
7. Documentación técnica de la API
8. Manual de usuario (instructores y alumnos)
9. Plan de despliegue
10. Suite de pruebas automatizadas

---

## 16. Glosario

| Término | Definición |
|---------|------------|
| Curso | Conjunto de módulos que forman una unidad de aprendizaje |
| Módulo | Agrupación de lecciones dentro de un curso |
| Lección | Unidad mínima de contenido (video, texto o código) |
| Paquete | Conjunto de 2 o más cursos agrupados con un precio especial |
| Inscripción | Relación entre un alumno y un curso (individual o como parte de un paquete) |
| Progreso | Porcentaje de lecciones completadas en un curso |
| Certificado | Documento que acredita la finalización de un curso o paquete |
| Foro | Espacio de discusión asociado a un curso |

---

**Fecha de creación:** 14 de abril de 2026  
**Versión:** 1.1  
**Estado:** Documento actualizado con funcionalidad de paquetes de cursos  
**Última actualización:** 14 de abril de 2026
