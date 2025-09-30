const { ProductoVenta } = require('../models');

class ProductoVentaDAO {
    constructor() { }

    async createProductoVenta(idventa, idproducto, cantidadvendida, subtotal, precioventa) {
        try {
            const productoVenta = await ProductoVenta.create({ 
                idventa, 
                idproducto, 
                cantidadvendida, 
                subtotal, 
                precioventa 
            });
            return productoVenta;
        } catch (error) {
            throw error;
        }
    }
    async obtenerProductoVenta() {
        try {
            const productosVenta = await ProductoVenta.findAll();
            return productosVenta;
        } catch (error) {
            throw error;
        }
    }
    async obtenerProductoVentaPorID(id) {
        try {
            const productosVentaID = await ProductoVenta.findByPK(id);
            return productosVentaID;
        } catch (error) {
            throw error;
        }
    }
    async actualizarProductoVenta(id, idventa, idproducto, cantidadvendida, subtotal, precioventa) {
        try {
            await ProductoVenta.update({ 
                idventa, 
                idproducto, 
                cantidadvendida, 
                subtotal, 
                precioventa }, 
                { where: { id } });
            const productoVentaEditado = await ProductoVenta.findByPK(id);
            return productoVentaEditado;
        } catch (error) {
            throw error;
        }
    }
    async eliminarProductoVenta(id) {
        try {
            const productoVenta = await ProductoVenta.findByPK(id);
            if (!productoVenta) {
                throw new Error('No se encontró el productoVenta');
            }
            await productoVenta.destroy();
            return 'ProductoVenta eliminado con Exito';
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new ProductoVentaDAO();