<p align="center">
  <img src="public/build/img/piscis-logo2.png" alt="Logo de Piscis Restaurante Cebichería" width="320">
</p>

# Cevichería Piscis: carta digital y pedidos por WhatsApp

Aplicación web para la cevichería Piscis. El cliente revisa la carta, personaliza sus platos, arma su pedido y lo envía por WhatsApp al restaurante, sin crear una cuenta.

Proyecto académico desarrollado en equipo entre octubre de 2023 y febrero de 2024.

## Vista previa

| Carta | Carrito |
| --- | --- |
| ![Carta de platos con bebidas recomendadas](docs/carta.png) | ![Carrito con el detalle y el total del pedido](docs/carrito.png) |

## Funcionalidades

- **Carta por categorías:** platos (Entradas, Perú, Kids y Autor) y bebidas (Bar, Infusiones, Refrescantes y Cervezas), con paginación.
- **Recomendaciones:** sugiere bebidas mientras se ven los platos, y platos mientras se ven las bebidas.
- **Platos personalizables:** permite agregar extras como ají, limón, cancha o chifles, y el precio se actualiza al momento.
- **Carrito de compras:** muestra cantidades y total, y conserva el pedido aunque se recargue la página.
- **Pedido por WhatsApp:** reúne los datos de entrega y el método de pago, y abre el chat con el mensaje ya redactado.
- **Diseño adaptable:** se ajusta a celular, tablet y escritorio, con animaciones al navegar.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Frontend | HTML, CSS y JavaScript, sin frameworks |
| Backend | PHP 8 con arquitectura MVC y router propios |
| Base de datos | MySQL en AWS RDS |
| Librerías | SweetAlert2, Font Awesome, phpdotenv |

## Cómo funciona

Los productos se guardan en MySQL. El backend en PHP los entrega en formato JSON desde `/api/productos`, y JavaScript construye la carta y maneja el carrito en el navegador. Al confirmar, el pedido se convierte en un mensaje de WhatsApp.

## Ejecutar en local

Necesitas PHP 8 con la extensión `mysqli` activada en `php.ini`, Composer y MySQL.

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/Guillermocr221/CevicheriaPiscis.git
   cd CevicheriaPiscis
   composer install
   ```

2. Importa la base de datos de ejemplo:

   ```bash
   mysql -u tu_usuario -p -e "source database/piscis.sql"
   ```

3. Copia `includes/.env.example` como `includes/.env` y completa tus datos de conexión.

4. Inicia el servidor y abre <http://localhost:3000>:

   ```bash
   php -S localhost:3000 -t public
   ```

## Autores

- [Guillermocr221](https://github.com/Guillermocr221)
- GiovanniAriass
