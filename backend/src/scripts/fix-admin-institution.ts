import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function fixAdminInstitution() {
  try {
    console.log('🔍 Buscando institución activa...');

    // 1. Buscar institución activa
    const institucion = await prisma.configuracioninstitucion.findFirst({
      where: { activo: true },
    });

    if (!institucion) {
      console.error('❌ No se encontró ninguna institución activa');
      console.log('\n💡 Creando institución de prueba...');

      const nuevaInstitucion = await prisma.configuracioninstitucion.create({
        data: {
          nombre: 'I.E. Example School',
          codigomodular: '0000000',
          ugel: 'UGEL 01',
          distrito: 'Lima',
          provincia: 'Lima',
          departamento: 'Lima',
          activo: true,
          logo_url: null,
        },
      });

      console.log(`✅ Institución creada: ${nuevaInstitucion.nombre}`);
      return fixAdminInstitution(); // Intentar de nuevo
    }

    console.log(`✅ Institución encontrada: ${institucion.nombre}`);

    // 2. Buscar usuario administrador
    console.log('🔍 Buscando usuario administrador...');
    const usuario = await prisma.usuario.findFirst({
      where: {
        OR: [
          { username: { contains: 'admin', mode: 'insensitive' } },
          { email: { contains: 'admin', mode: 'insensitive' } },
        ],
      },
    });

    if (!usuario) {
      console.error('❌ No se encontró ningún usuario administrador');
      process.exit(1);
    }

    console.log(`✅ Usuario encontrado: ${usuario.username} (${usuario.email})`);

    // 3. Verificar si ya existe la relación
    console.log('🔍 Verificando relación institución-usuario...');
    const relacionExistente = await prisma.institucionusuario.findFirst({
      where: {
        institucion_id: institucion.id,
        usuario_id: usuario.id,
      },
    });

    if (relacionExistente) {
      console.log('✅ La relación ya existe');

      // Asegurarse que esté activa
      if (!relacionExistente.activo) {
        await prisma.institucionusuario.update({
          where: { id: relacionExistente.id },
          data: { activo: true },
        });
        console.log('✅ Relación activada');
      }
    } else {
      // 4. Crear la relación
      console.log('📝 Creando relación institución-usuario...');
      await prisma.institucionusuario.create({
        data: {
          institucion_id: institucion.id,
          usuario_id: usuario.id,
          esadministrador: true,
          activo: true,
        },
      });
      console.log('✅ Relación creada exitosamente');
    }

    // 5. Mostrar resumen
    console.log('\n📊 Resumen:');
    console.log(`   Usuario: ${usuario.username}`);
    console.log(`   Email: ${usuario.email}`);
    console.log(`   Institución: ${institucion.nombre}`);
    console.log(`   Institución ID: ${institucion.id}`);
    console.log('\n✅ ¡Todo listo! Ahora puedes usar el sistema.');

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

fixAdminInstitution();
