# AgendaTurnos - Proyecto DevOps

## Descripción

AgendaTurnos es una aplicación web estática destinada a la
consulta de especialidades médicas, visualización de horarios
simulados y demostración de solicitudes de atención médica.

El proyecto implementa prácticas DevOps mediante Docker,
Docker Compose, Nginx y GitHub Actions.

Corresponde a la actividad evaluativa de la Unidad 3
de la asignatura DevOps de IACC.

## Objetivo

Implementar un pipeline CI/CD reproducible que permita
automatizar la construcción, validación y despliegue
controlado de una aplicación web en un entorno simulado.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- GitHub Actions
- Docker
- Docker Compose
- Nginx

## Requisitos previos

- Git instalado.
- Docker Desktop instalado y funcionando.
- Docker Compose disponible.
- Puerto local 8080 disponible.
- Navegador web.
- Conexión a Internet para descargar las imágenes requeridas.

## Clonar el repositorio

```bash
git clone https://github.com/miguelfajardotoro-web/agendaturnos-devops.git
```

## Ingresar al directorio

```bash
cd agendaturnos-devops
```

## Validar configuración

```bash
docker compose config
```

## Construir la imagen Docker

```bash
docker compose build
```

## Ejecutar el servicio

```bash
docker compose up -d
```

## Comprobar el estado del contenedor

```bash
docker compose ps
```

El contenedor debe alcanzar el estado healthy.

## Acceso a la aplicación

Página principal:

http://localhost:8080

Ruta de verificación:

http://localhost:8080/verificacion.html

## Verificación HTTP

Desde PowerShell:

```powershell
curl.exe -I http://localhost:8080
```

```powershell
curl.exe -I http://localhost:8080/verificacion.html
```

Se espera obtener una respuesta HTTP 200 OK.

Verificación de contenido:

```powershell
curl.exe -s http://localhost:8080/verificacion.html |
Select-String "SERVICIO OPERATIVO"
```

## Monitoreo del servicio

Consultar registros del contenedor:

```bash
docker logs agendaturnos-web
```

Consultar consumo de recursos:

```bash
docker stats --no-stream agendaturnos-web
```

## Pipeline CI/CD

El workflow se encuentra ubicado en:

.github/workflows/ci-cd.yml

El pipeline está compuesto por tres etapas.

### Build

- Obtención del código fuente.
- Validación de archivos.
- Validación de Docker Compose.
- Construcción de imagen Docker.
- Exportación de la imagen como artefacto.

### Test

- Recuperación de la imagen.
- Validación del contenido HTML.
- Ejecución de un contenedor temporal.
- Comprobación de respuestas HTTP.
- Verificación de recursos CSS y JavaScript.
- Limpieza del entorno de pruebas.

### Deploy

- Despliegue controlado mediante Docker Compose.
- Verificación del estado healthy.
- Validación de la página principal.
- Comprobación de verificacion.html.
- Finalización del entorno simulado.

## Condiciones de ejecución

| Evento | Build | Test | Deploy |
|---|---|---|---|
| Push a rama secundaria | Sí | Sí | No |
| Pull Request hacia main | Sí | Sí | No |
| Push a main | Sí | Sí | Sí |

Cada etapa requiere que la etapa anterior sea exitosa.

## Detener el servicio

```bash
docker compose down
```

## Consideraciones

- Proyecto exclusivamente académico.
- El formulario utiliza datos ficticios.
- No se realizan reservas médicas reales.
- No se utiliza una base de datos.
- No se requiere infraestructura cloud para el servicio.
- El despliegue automatizado es temporal y simulado.
- El healthcheck realiza consultas periódicas cada 30 segundos.
- No deben incorporarse credenciales ni información sensible.

## Versión

1.0