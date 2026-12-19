# ==========================================
# PROYECTO: AgendaTurnos
# ASIGNATURA: DevOps
# ENTORNO: Desarrollo simulado
# ==========================================

# Utilizar Nginx sobre Alpine Linux
FROM nginx:alpine

# Información descriptiva de la imagen
LABEL proyecto="AgendaTurnos"
LABEL version="1.0"
LABEL entorno="Desarrollo"

# Eliminar los archivos web predeterminados
# incluidos en la imagen de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiar los archivos de la aplicación web
# al directorio público del servidor Nginx
COPY web/ /usr/share/nginx/html/

# Documentar el puerto interno del servicio
EXPOSE 80

# Ejecutar Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]