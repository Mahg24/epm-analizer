# EPM Analyzer

EPM Analyzer es una API REST robusta construida bajo Node.js, Express y TypeScript. Utiliza Prisma como ORM para mapear la base de datos PostgreSQL, y se ejecuta enteramente sobre un ecosistema de Docker.

## Requisitos

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

## Ejecutar con un Solo Comando

Para descargar las imágenes necesarias, construir la API desde el código fuente y levantar los contenedores interconectados con su respectiva red y volúmenes, ejecuta en la raíz de este proyecto:

```bash
docker-compose up --build -d
```

Este comando levantará la base de datos **PostgreSQL** y, una vez que el healthcheck confirme que está lista para aceptar conexiones, la aplicación Node ejecutará las migraciones (`prisma migrate deploy`) e iniciará en el puerto `3000`.

## Endpoints de la API

### Insertar Datos (Factura + Servicios)
Registra el reporte de una nueva factura EPM.

- **Método:** `POST`
- **Ruta:** `/api/epm/save-data`
- **Body de Ejemplo:**

```json
{
  "contrato": "12345678",
  "periodo": "2024-02",
  "fecha_pago": "2024-02-15T00:00:00Z",
  "total": 150000.50,
  "servicios": {
    "acueducto": { "consumo": 15.5, "valor": 30000.00 },
    "alcantarillado": { "consumo": 15.5, "valor": 25000.00 },
    "energia": { "consumo": 120.0, "valor": 70000.00 },
    "gas": { "consumo": 20.0, "valor": 15000.50 },
    "aseo": { "consumo": 0, "valor": 10000.00 }
  }
}
```

### Consultar Reporte
Obtiene el reporte de los 3 meses más recientes del contrato y compara si el último mes tiene un incremento/decremento respecto al mes inmediatamente anterior.

- **Método:** `GET`
- **Ruta:** `/api/epm/report?contrato=12345678`

## Arquitectura

- **Contenedor 1 (App):** Construido a partir de un Dockerfile Mutistage, que compila el código TypeScript a JavaScript durante la fase build, e inyecta solo los archivos relevantes compilados y el cliente Prisma (`dependencies`) dentro de la fase productiva del contenedor Alpine.
- **Contenedor 2 (DB):** Imagen oficial de `postgres:15-alpine` que expone el puerto 5432 usando el volumen persistente `postgres_data`, asegurándose de que una parada o un build posterior no elimine la metadata almacenada.
