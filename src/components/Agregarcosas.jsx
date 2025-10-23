import React, { useEffect, useRef } from "react";
import { useState } from "react";

export default function AgregarEquipo({ products, setProducts }) {
  const [visible, setVisible] = useState(false);

  const [image, setImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const prevObjectUrl = useRef(null);

  const [product, setProduct] = useState({
    nombre: "",
    descripcion: "",
    src: null,
    cantidad: 1,
    id: Date.now(),
  });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // revocar URL previa si existe
      if (prevObjectUrl.current) {
        try {
          URL.revokeObjectURL(prevObjectUrl.current);
        } catch (err) {}
      }
      const url = URL.createObjectURL(file);
      prevObjectUrl.current = url;
      setImage(url);
      setImageName(file.name);
      setProduct({ ...product, src: url });
    }
  };

  const clearImage = () => {
    if (prevObjectUrl.current) {
      try {
        URL.revokeObjectURL(prevObjectUrl.current);
      } catch (err) {}
      prevObjectUrl.current = null;
    }
    setImage(null);
    setImageName("");
    setProduct({ ...product, src: null });
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (prevObjectUrl.current) {
        try {
          URL.revokeObjectURL(prevObjectUrl.current);
        } catch (err) {}
      }
    };
  }, []);

  const agregarEquipo = (e) => {
    e.preventDefault();
    // normalizar cantidad a número
    const cantidadNum = Number(product.cantidad) || 1;
    const newProduct = { ...product, cantidad: cantidadNum, id: Date.now() };
    const copyProducts = [...products, newProduct];

    setProducts(copyProducts);
    setProduct({
      nombre: "",
      descripcion: "",
      src: null,
      cantidad: 1,
      id: Date.now(),
    });
    clearImage();
    setVisible(false);
  };

  return (
    <div className="w-screen flex justify-center mt-6">
      <div className="w-11/12 md:w-3/4 lg:w-2/3 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-slate-100">
            Agregue su equipo
          </h2>
          <button
            onClick={() => setVisible(!visible)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-sm hover:scale-105 transition-transform"
          >
            {visible ? "Ocultar" : "Agregar nuevo"}
          </button>
        </div>

        {visible && (
          <form className="grid grid-cols-1 md:grid-cols-3 gap-4" onSubmit={agregarEquipo}>
            <div className="md:col-span-2 flex flex-col gap-3">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  placeholder="Nombre del equipo"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  required
                  value={product.nombre}
                  onChange={(e) => setProduct({ ...product, nombre: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="descripcion" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                  Descripción
                </label>
                <textarea
                  id="descripcion"
                  name="descripcion"
                  placeholder="Describe el equipo"
                  className="mt-1 block w-full rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  required
                  value={product.descripcion}
                  onChange={(e) => setProduct({ ...product, descripcion: e.target.value })}
                />
              </div>

              <div className="flex gap-3 items-end">
                <div className="flex-1">
                  <label htmlFor="cantidad" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Cantidad
                  </label>
                  <input
                    type="number"
                    id="cantidad"
                    name="cantidad"
                    placeholder="Cantidad"
                    className="mt-1 w-32 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                    min={1}
                    required
                    value={product.cantidad}
                    onChange={(e) => setProduct({ ...product, cantidad: e.target.value })}
                  />
                </div>

                <div className="flex-1">
                  <label htmlFor="imagen" className="block text-sm font-medium text-slate-700 dark:text-slate-200">
                    Imagen
                  </label>
                  <input
                    id="imagen"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="mt-1 block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    name="imagen"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-emerald-500 text-white hover:bg-emerald-600 shadow-md transition-colors"
                >
                  Agregar equipo
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProduct({ nombre: "", descripcion: "", src: null, cantidad: 1, id: Date.now() });
                    clearImage();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-gray-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border hover:bg-gray-200 transition-colors"
                >
                  Limpiar
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center justify-start gap-3">
              <div className="w-40 h-40 rounded-lg border border-dashed border-gray-300 dark:border-slate-600 overflow-hidden flex items-center justify-center bg-gray-50 dark:bg-slate-700">
                {image ? (
                  <img src={image} alt="preview" className="object-cover w-full h-full" />
                ) : (
                  <div className="text-sm text-slate-400 text-center px-2">
                    Vista previa
                    <br /> (sin imagen)
                  </div>
                )}
              </div>

              {imageName && (
                <div className="text-xs text-slate-600 dark:text-slate-300 text-center px-2">{imageName}</div>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={clearImage}
                  className="px-3 py-1 rounded-md bg-red-100 text-red-700 hover:bg-red-200 text-sm"
                >
                  Quitar imagen
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}