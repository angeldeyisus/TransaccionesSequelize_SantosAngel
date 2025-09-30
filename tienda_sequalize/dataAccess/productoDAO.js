const { where } = require('sequelize');
const { Producto } = require('../models');

class ProductoDAO{
    constructor(){}

    async createProducto(nombre, precio, cantidad){
        try {
            const producto = await Producto.create({nombre, precio, cantidad})
            return producto;
        } catch (error) {
            throw error;
        }
    }

    async obtenerProducto(){
        try {
            const productos = await Producto.findAll();
            return productos
        } catch (error) {
            throw error;
        }
    }

    async obtenerProductoPorID(id){
        try {
            const productosID = await Producto.findByPK(id)
            return productosID
        } catch (error) {
            throw error;
        }
    }

    async actualizarProducto(id, nombre, precio, cantidad){
        try {
            await Producto.update({nombre, precio, cantidad}, { where: { id }});
            const productoEditado = await Producto.findByPK(id)
            return productoEditado;
        } catch (error) {
            throw error;
        }
    }

    async eliminarProducto(id) {
        try {
            const producto = await Producto.findByPK(id);
            if (!producto) {
                throw new Error('No se encontró el producto');
            }
            await producto.destroy();
            return 'Producto eliminado con Exito'
        } catch (error) {
            throw error;
        }
    }
}

module.exports = new ProductoDAO();