import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function assignAllUsers() {
  try {
    // Obtener la institución activa
    const institucion = await prisma.configuracioninstitucion.findFirst({
      where: { activo: true },
    });

    if (!institucion) {
      console.error('❌ No se encontró institución activa');
      process.exit(1);
    }

    console.log(`🏫 Institución: ${institucion.nombre}\n`);

    // Obtener todos los usuarios activos
    const usuarios = await prisma.usuario.findMany({
      where: { activo: true },
    });

    console.log(`👥 Encontrados ${usuarios.length} usuarios activos\n`);

    for (const usuario of usuarios) {
      // Verificar si ya tiene institución asignada
      const yaAsignado = await prisma.institucionusuario.findFirst({
        where: {
          usuario_id: usuario.id,
          institucion_id: institucion.id,
        },
      });

      if (yaAsignado) {
        console.log(`✓ ${usuario.username} - Ya tiene institución asignada`);

        // Asegurarse que esté activo
        if (!yaAsignado.activo) {
          await prisma.institucionusuario.update({
            where: { id: yaAsignado.id },
            data: { activo: true },
          });
          console.log(`  → Activado`);
        }
      } else {
        // Asignar institución
        await prisma.institucionusuario.create({
          data: {
            institucion_id: institucion.id,
            usuario_id: usuario.id,
            esadministrador: usuario.username.toLowerCase().includes('admin'),
            activo: true,
          },
        });
        console.log(`+ ${usuario.username} - Institución asignada`);
      }
    }

    console.log('\n✅ ¡Todos los usuarios tienen institución asignada!');

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

assignAllUsers();
