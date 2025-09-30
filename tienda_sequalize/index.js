const ProductoDAO = require('../tienda_sequalize/dataAccess/productoDAO');
const VentaDAO = require('../tienda_sequalize/dataAccess/ventaDAO');
const ProductoVentaDAO = require('../tienda_sequalize/dataAccess/productoVentaDAO');
const { sequelize } = require('../tienda_sequalize/models');

async function realizarTransacciones() {
    try {
        await sequelize.sync();

        //crear un producto
        const nuevoProducto = await ProductoDAO.createProducto('Producto A', 100.00, 50);
        console.log('Producto creado:', nuevoProducto.toJSON());

        //crear una venta
        const nuevaVenta = await VentaDAO.createVenta(118.00, 18.00);
        console.log('Venta creada:', nuevaVenta.toJSON());

        //crear un productoVenta asociado a la venta y al producto
        const productoVenta = await ProductoVentaDAO.createProductoVenta(
            nuevaVenta.id, 
            nuevoProducto.id, 
            3, // cantidadvendida
            200.00, // subtotal
            100.00 // precioventa
        );
        console.log('ProductoVenta creado:', productoVenta.toJSON());

        //Leer productos y ventas
        const productos = await ProductoDAO.obtenerProducto();
        console.log('Productos:', productos);

        const ventas = await VentaDAO.obtenerVenta();
        console.log('Ventas:', ventas);

        //Actualizar producto
        await ProductoDAO.actualizarProducto(nuevoProducto.id, 'Producto A Modificado', 120.99, 40);
        console.log('Productos: ', productos.toJSON());

        //Eliminar venta
        await VentaDAO.eliminarVenta(nuevaVenta.id);
        console.log('Venta Eliminada');

        // Obtener todas la ventas nuevamente
        const ventasActualizadas = await VentaDAO.obtenerVenta();
        console.log('Ventas Actualizadas:', ventasActualizadas.toJSON());
    } catch (error) {
        console.error('Error en las transacciones:', error);
    } finally {
        //cierra la conexion a la base de datos cuanto todas las transacciones han finalizado
        await sequelize.close();
    }
}

// Ejecutar las transacciones
realizarTransacciones();