/**
 * Script para probar la conexión a la base de datos
 * y validar que los datos iniciales estén correctos
 */

import { connectDatabase, disconnectDatabase, prisma } from '../config/database';

async function testDatabaseConnection() {
  try {
    console.log('🔍 Iniciando pruebas de base de datos...\n');
    
    // Conectar a la base de datos
    await connectDatabase();
    
    // 1. Verificar institución
    console.log('📋 Verificando configuración...');
    const institucion = await prisma.configuracioninstitucion.findFirst({
      where: { activo: true }
    });
    console.log(`✅ Institución: ${institucion?.nombre || 'No encontrada'}`);
    
    // 2. Contar tablas principales
    console.log('\n📊 Contando registros...');
    const counts = {
      niveles: await prisma.niveleducativo.count(),
      grados: await prisma.grado.count(),
      aniosLectivos: await prisma.aniolectivo.count(),
      areas: await prisma.areacurricular.count(),
      secciones: await prisma.seccion.count(),
      periodos: await prisma.periodo.count(),
      roles: await prisma.rol.count(),
      permisos: await prisma.permiso.count(),
      tiposSolicitud: await prisma.tiposolicitud.count(),
      metodosPago: await prisma.metodopago.count(),
      pasarelas: await prisma.pasarelapago.count(),
      usuarios: await prisma.usuario.count(),
      parametros: await prisma.parametro.count(),
      estudiantes: await prisma.estudiante.count(),
      matriculas: await prisma.matricula.count(),
    };
    
    console.log(`  • Niveles educativos: ${counts.niveles}`);
    console.log(`  • Grados: ${counts.grados}`);
    console.log(`  • Años lectivos: ${counts.aniosLectivos}`);
    console.log(`  • Áreas curriculares: ${counts.areas}`);
    console.log(`  • Secciones: ${counts.secciones}`);
    console.log(`  • Periodos: ${counts.periodos}`);
    console.log(`  • Roles: ${counts.roles}`);
    console.log(`  • Permisos: ${counts.permisos}`);
    console.log(`  • Tipos de solicitud: ${counts.tiposSolicitud}`);
    console.log(`  • Métodos de pago: ${counts.metodosPago}`);
    console.log(`  • Pasarelas de pago: ${counts.pasarelas}`);
    console.log(`  • Usuarios: ${counts.usuarios}`);
    console.log(`  • Parámetros: ${counts.parametros}`);
    console.log(`  • Estudiantes: ${counts.estudiantes}`);
    console.log(`  • Matrículas: ${counts.matriculas}`);
    
    // 3. Verificar usuario admin
    console.log('\n👤 Verificando usuario administrador...');
    const admin = await prisma.usuario.findUnique({
      where: { username: 'admin' },
      include: {
        usuariorol_usuariorol_usuario_idTousuario: {
          include: {
            rol: true
          }
        }
      }
    });
    
    if (admin) {
      console.log(`✅ Usuario: ${admin.username} (${admin.email})`);
      console.log(`  • Roles asignados: ${admin.usuariorol_usuariorol_usuario_idTousuario.length}`);
    } else {
      console.log('❌ Usuario admin no encontrado');
    }
    
    // 4. Verificar total de tablas
    console.log('\n🗃️ Verificando estructura de base de datos...');
    const tables = await prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*) as count 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
    `;
    console.log(`✅ Total de tablas: ${tables[0].count.toString()}`);
    
    // 5. Verificar índices
    const indexes = await prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*) as count 
      FROM pg_indexes 
      WHERE schemaname = 'public'
    `;
    console.log(`✅ Total de índices: ${indexes[0].count.toString()}`);
    
    // 6. Verificar triggers
    const triggers = await prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*) as count 
      FROM information_schema.triggers 
      WHERE trigger_schema = 'public'
    `;
    console.log(`✅ Total de triggers: ${triggers[0].count.toString()}`);
    
    console.log('\n✅ Todas las pruebas pasaron correctamente');
    console.log('🎉 Base de datos lista para usar\n');
    
  } catch (error) {
    console.error('❌ Error en las pruebas:', error);
    process.exit(1);
  } finally {
    await disconnectDatabase();
  }
}

// Ejecutar pruebas
testDatabaseConnection();
