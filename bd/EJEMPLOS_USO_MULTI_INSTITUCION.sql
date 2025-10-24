-- ============================================
-- EJEMPLOS DE USO - INSTITUCIÓN ÚNICA
-- ============================================

-- ⚠️ IMPORTANTE: Solo puede haber UNA institución activa en el sistema
-- La base de datos está configurada para que cada institución que compre
-- el sistema tenga su propia instalación con SUS datos.

-- ============================================
-- PASO 1: CONFIGURAR LA INSTITUCIÓN
-- ============================================

-- Al instalar el sistema, lo primero es configurar la institución:
INSERT INTO ConfiguracionInstitucion (
    codigoModular, 
    nombre, 
    ugel, 
    distrito,
    provincia,
    departamento,
    direccion,
    telefono,
    email,
    logo_url,
    nombreDirector,
    cargoDirector,
    firma_url,
    textoLegal,
    activo
) VALUES (
    '0123456',  -- Código modular de la institución
    'I.E. Glorioso San Carlos',  -- Nombre completo
    'UGEL Puno',
    'Puno',
    'Puno',
    'Puno',
    'Jr. Lima 456, Puno',
    '051-123456',
    'director@sancarlos.edu.pe',
    'https://mi-cdn.com/logo.png',  -- URL del logo
    'Carlos Mamani Quispe',  -- Nombre del director
    'Director',
    'https://mi-cdn.com/firma-director.png',  -- URL de la firma
    'Emitido en cumplimiento de la R.M. N° 123-2024-MINEDU',
    true
);

-- ✅ Ahora la institución está configurada y lista para usar


-- ============================================
-- PASO 2: CREAR NIVELES EDUCATIVOS
-- ============================================

-- Opcional: Crear niveles educativos si tu institución los necesita
INSERT INTO NivelEducativo (codigo, nombre, orden)
VALUES 
    ('INICIAL', 'Educación Inicial', 1),
    ('PRIMARIA', 'Educación Primaria', 2),
    ('SECUNDARIA', 'Educación Secundaria', 3);

-- ⚠️ NOTA: institucion_id se asigna automáticamente


-- ============================================
-- PASO 3: INSERTAR DATOS (TODO AUTOMÁTICO)
-- ============================================

-- A partir de aquí, NUNCA necesitas especificar institucion_id
-- Se asigna automáticamente a la institución configurada

-- 1. Insertar estudiantes
INSERT INTO Estudiante (
    dni, apellidoPaterno, apellidoMaterno, nombres, 
    fechaNacimiento, sexo, email, telefono
) VALUES 
    ('12345678', 'Pérez', 'López', 'Juan Carlos', '2010-05-15', 'H', 'juan@email.com', '987654321'),
    ('87654321', 'Mamani', 'Quispe', 'Rosa María', '2011-08-20', 'M', 'rosa@email.com', '987123456'),
    ('11223344', 'Condori', 'Apaza', 'Luis Miguel', '2010-03-12', 'H', 'luis@email.com', '987789456');

-- ✅ institucion_id se asigna automáticamente


-- 2. Crear años lectivos
INSERT INTO AnioLectivo (anio, fechaInicio, fechaFin, activo, observaciones)
VALUES 
    (2024, '2024-03-01', '2024-12-20', true, 'Año lectivo 2024'),
    (2023, '2023-03-01', '2023-12-20', false, 'Año lectivo 2023');

-- ✅ institucion_id se asigna automáticamente


-- 3. Crear grados
INSERT INTO Grado (numero, nombre, nombreCorto, orden)
VALUES 
    (1, 'Primer Grado', '1ro', 1),
    (2, 'Segundo Grado', '2do', 2),
    (3, 'Tercer Grado', '3ro', 3),
    (4, 'Cuarto Grado', '4to', 4),
    (5, 'Quinto Grado', '5to', 5);

-- ✅ institucion_id se asigna automáticamente


-- 4. Configurar métodos de pago
INSERT INTO MetodoPago (codigo, nombre, tipo, requiereValidacion, activo)
VALUES 
    ('YAPE', 'Yape', 'BILLETERA_DIGITAL', true, true),
    ('PLIN', 'Plin', 'BILLETERA_DIGITAL', true, true),
    ('POS_VISA', 'POS Visa/Mastercard', 'POS', true, true),
    ('EFECTIVO', 'Efectivo', 'EFECTIVO', false, true);

-- ✅ institucion_id se asigna automáticamente


-- ============================================
-- ============================================
-- CONSULTAS BÁSICAS
-- ============================================

-- Como solo hay una institución, las consultas son simples:

-- Listar todos los estudiantes
SELECT * FROM Estudiante ORDER BY nombreCompleto;

-- Buscar estudiante por DNI
SELECT * FROM Estudiante WHERE dni = '12345678';

-- Estudiantes activos
SELECT * FROM Estudiante WHERE estado = 'ACTIVO';


-- ============================================
-- ACTUALIZAR CONFIGURACIÓN DE LA INSTITUCIÓN
-- ============================================

-- Cambiar datos de la institución (ejemplo: nuevo director)
UPDATE ConfiguracionInstitucion
SET nombreDirector = 'Nuevo Director',
    telefono = '051-999888',
    email = 'nuevo@email.com'
WHERE activo = true;

-- Actualizar logo
UPDATE ConfiguracionInstitucion
SET logo_url = 'https://nuevo-cdn.com/logo.png',
    firma_url = 'https://nuevo-cdn.com/firma.png'
WHERE activo = true;


-- ============================================
-- VER CONFIGURACIÓN ACTUAL
-- ============================================

-- Ver toda la configuración de la institución
SELECT * FROM ConfiguracionInstitucion WHERE activo = true;

-- Ver solo datos básicos
SELECT nombre, nombreDirector, telefono, email
FROM ConfiguracionInstitucion 
WHERE activo = true;


-- ============================================
-- ESTADÍSTICAS DE LA INSTITUCIÓN
-- ============================================

-- Total de estudiantes
SELECT COUNT(*) AS total_estudiantes
FROM Estudiante;

-- Estudiantes por estado
SELECT estado, COUNT(*) AS cantidad
FROM Estudiante
GROUP BY estado;

-- Estudiantes por año lectivo
SELECT al.anio, COUNT(m.id) AS total_matriculados
FROM AnioLectivo al
LEFT JOIN Matricula m ON m.anioLectivo_id = al.id
GROUP BY al.anio
ORDER BY al.anio DESC;


-- ============================================
-- DESDE LA APLICACIÓN (Backend)
-- ============================================

/*
Como solo hay UNA institución, tu código es mucho más simple:

// Node.js - NO necesitas establecer institución
app.post('/estudiantes', async (req, res) => {
    const { dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo } = req.body;
    
    // El INSERT asigna automáticamente la institución
    const result = await pool.query(
        `INSERT INTO Estudiante (dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo]
    );
    
    res.json(result.rows[0]);
});

// Python - Igual de simple
def crear_estudiante(dni, apellido_paterno, apellido_materno, nombres, fecha_nacimiento, sexo):
    cursor.execute(
        "INSERT INTO Estudiante (dni, apellidoPaterno, apellidoMaterno, nombres, fechaNacimiento, sexo) "
        "VALUES (%s, %s, %s, %s, %s, %s) RETURNING *",
        (dni, apellido_paterno, apellido_materno, nombres, fecha_nacimiento, sexo)
    )
    return cursor.fetchone()
*/


-- ============================================
-- ⚠️ IMPORTANTE: RESTRICCIONES
-- ============================================

-- ❌ NO se puede crear una segunda institución activa
-- Esto fallará:
/*
INSERT INTO ConfiguracionInstitucion (
    codigoModular, nombre, ugel, distrito, nombreDirector, activo
) VALUES (
    '9999999', 'Otra Institución', 'UGEL X', 'X', 'Director X', true
);
-- ERROR: Solo puede haber una institución activa
*/

-- ✅ Si necesitas cambiar completamente de institución (migración):
-- 1. Desactiva la actual (esto marca activo = false)
-- 2. Crea la nueva
-- PERO: Esto es una operación administrativa muy especial


-- ============================================
-- RESUMEN
-- ============================================

/*
✅ VENTAJAS DE INSTITUCIÓN ÚNICA:

1. ✨ SIMPLICIDAD TOTAL
   - NO necesitas especificar institucion_id en INSERT
   - NO necesitas filtrar por institución en SELECT
   - NO necesitas gestionar sesiones
   
2. 🔒 SEGURIDAD AUTOMÁTICA
   - La base de datos garantiza que solo exista UNA institución
   - Imposible mezclar datos entre instituciones
   - Cada instalación del sistema es independiente

3. 🚀 PERFORMANCE
   - Queries más simples
   - No necesitas JOINs innecesarios
   - Los índices son más eficientes

4. 📦 MODELO DE NEGOCIO
   - Cada institución compra su propia instalación
   - Datos completamente privados y aislados
   - No hay riesgo de fuga de datos
   
5. 💰 CONFIGURACIÓN PERSONALIZADA
   - Cada institución configura sus propios:
     * Grados (flexibles 1-10)
     * Áreas curriculares
     * Métodos de pago
     * Tipos de solicitudes
     * Roles y permisos

📝 USO DIARIO:
- Crea UNA VEZ la institución al instalar
- Luego olvídate de institucion_id
- Todo se asigna automáticamente

🎯 IDEAL PARA:
- SaaS con instalaciones dedicadas
- On-premise por institución
- Máxima privacidad y personalización
*/
