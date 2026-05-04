INSERT INTO usuario (nombre, apellido, correo, password, rol)
VALUES ('Administrador', 'PuppyPet', 'admin@puppypet.cl', '123456', 'ADMIN');

INSERT INTO empresa_emisora (
    rut_emisor,
    razon_social,
    giro_emisor,
    correo_emisor,
    sucursal,
    direccion_origen,
    comuna_origen,
    ciudad_origen
)
VALUES (
    '76234567-8',
    'PuppyPet SPA',
    'Venta de alimentos y accesorios para mascotas',
    'contacto@puppypet.cl',
    'Casa Matriz',
    'Av. Principal 123',
    'Puente Alto',
    'Santiago'
);

INSERT INTO cliente (
    rut,
    razon_social,
    giro,
    correo,
    telefono,
    direccion,
    comuna,
    ciudad
)
VALUES (
    '66666666-6',
    'Consumidor Final',
    'Sin giro',
    'cliente@puppypet.cl',
    '999999999',
    'Sin dirección',
    'Puente Alto',
    'Santiago'
);

INSERT INTO categoria (nombre_categoria, descripcion)
VALUES 
('Perros', 'Alimentos y productos para perros'),
('Gatos', 'Alimentos y productos para gatos'),
('Snack', 'Snacks y premios para mascotas'),
('Accesorios', 'Accesorios para mascotas'),
('Higiene', 'Productos de higiene'),
('Juguetes', 'Juguetes para mascotas');

INSERT INTO producto (
    codigo_interno,
    nombre_producto,
    descripcion,
    precio,
    stock,
    imagen_url,
    id_categoria
)
VALUES
('PER001', 'Alimento perro adulto 3kg', 'Alimento seco para perro adulto', 12990, 20, '/assets/images/perro-1.jpg', 1),
('PER002', 'Alimento cachorro 2kg', 'Alimento seco para cachorro', 10990, 15, '/assets/images/perro-2.jpg', 1),
('PER003', 'Correa ajustable para perro', 'Correa resistente ajustable', 6990, 30, '/assets/images/perro-3.jpg', 1),

('GAT001', 'Alimento gato adulto 3kg', 'Alimento seco para gato adulto', 11990, 25, '/assets/images/gato-1.jpg', 2),
('GAT002', 'Arena sanitaria 10kg', 'Arena sanitaria para gatos', 8990, 40, '/assets/images/gato-2.jpg', 2),
('GAT003', 'Rascador pequeño', 'Rascador básico para gato', 14990, 10, '/assets/images/gato-3.jpg', 2),

('SNA001', 'Snack dental perro', 'Snack dental para limpieza bucal', 3990, 50, '/assets/images/snack-1.jpg', 3),
('SNA002', 'Premios sabor pollo', 'Premios blandos sabor pollo', 2990, 60, '/assets/images/snack-2.jpg', 3),
('SNA003', 'Snack gato salmón', 'Snack para gato sabor salmón', 2490, 45, '/assets/images/snack-3.jpg', 3),

('ACC001', 'Plato plástico mediano', 'Plato para agua o comida', 2990, 35, '/assets/images/accesorio-1.jpg', 4),
('ACC002', 'Cama mascota mediana', 'Cama acolchada para mascota', 19990, 12, '/assets/images/accesorio-2.jpg', 4),
('ACC003', 'Arnés para perro', 'Arnés ajustable talla M', 9990, 18, '/assets/images/accesorio-3.jpg', 4),

('HIG001', 'Shampoo para perro', 'Shampoo suave para perro', 5990, 22, '/assets/images/higiene-1.jpg', 5),
('HIG002', 'Toallitas húmedas', 'Toallitas de limpieza para mascotas', 3490, 33, '/assets/images/higiene-2.jpg', 5),
('HIG003', 'Cepillo para pelo', 'Cepillo para cuidado de pelaje', 4990, 27, '/assets/images/higiene-3.jpg', 5),

('JUG001', 'Pelota de goma', 'Pelota resistente para perro', 2990, 40, '/assets/images/juguete-1.jpg', 6),
('JUG002', 'Ratón de juguete', 'Juguete pequeño para gato', 1990, 50, '/assets/images/juguete-2.jpg', 6),
('JUG003', 'Cuerda mordedora', 'Cuerda resistente para juego', 3990, 30, '/assets/images/juguete-3.jpg', 6);