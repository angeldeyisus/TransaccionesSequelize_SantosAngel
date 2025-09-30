const { Venta } = require('../models');

class VentaDAO {
    constructor() { }

    async createVenta(total, iva) {
        try {
            const venta = await Venta.create({ total, iva });
            return venta;
        } catch (error) {
            throw error;
        }
    }

    async obtenerVenta() {
        try {
            const ventas = await Venta.findAll();
            return ventas;
        } catch (error) {
            throw error;
        }
    }

    async obtenerVentaPorID(id) {
        try {
            const ventaID = await Venta.findByPK(id);
            return ventaID;
        } catch (error) {
            throw error;
        }
    }

    async actualizarVenta(id, total, iva) {
        try {
            await Venta.update({ total, iva }, { where: { id } });
            const ventaEditada = await Venta.findByPK(id);
            return ventaEditada;
        } catch (error) {
            throw error;
        }
    }
    
    async eliminarVenta(id) {
        try {
            const venta = await Venta.findByPK(id);
            if (!venta) {
                throw new Error('No se encontró la venta');
            }
            await venta.destroy();
            return 'Venta eliminada con Exito';
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new VentaDAO();