# Provedores Latinos - Estado y Documentación

## Resumen de Prueba de Conectividad

**Fecha:** 23 de noviembre de 2026  
**Total probados:** 20  
**Activos:** 8  
**No activos:** 12  

---

## Proveedores Activos ✅

| # | Dominio | URL Base | Estado |
|---|---------|----------|--------|
| 1 | `cinecalidad.mx` | https://cinecalidad.mx | ✅ Activo |
| 2 | `repelisplus.to` | https://repelisplus.to | ✅ Activo |
| 3 | `pelisplus2.com` | https://pelisplus2.com | ✅ Activo |
| 4 | `cinelatino.com` | https://cinelatino.com | ✅ Activo |
| 5 | `pelismart.com` | https://pelismart.com | ✅ Activo |
| 6 | `pelisonline.com` | https://pelisonline.com | ✅ Activo |
| 7 | `pelislatino.com` | https://pelislatino.com | ✅ Activo |
| 8 | `cinex.com` | https://cinex.com | ✅ Activo |

---

## Proveedores No Activos ❌

### DNS / Error de Conexión

| # | Dominio | URL Base | Error | Acción requerida |
|---|---------|----------|-------|-------------------|
| 1 | `pelisplus.cloud` | https://pelisplus.cloud | DNS (dominio no existe) | Reemplazar con dominio activo |
| 2 | `cuevana3.co` | https://cuevana3.co | DNS (dominio no existe) | Reemplazar con dominio activo |
| 3 | `seriespe.lat` | https://seriespe.lat | DNS (dominio no existe) | Reemplazar con dominio activo |
| 4 | `seriesyonkis.nu` | https://seriesyonkis.nu | DNS (dominio no existe) | Reemplazar con dominio activo |
| 5 | `pelilink.com` | https://pelilink.com | DNS (dominio no existe) | Reemplazar con dominio activo |
| 6 | `pelixcinema.com` | https://pelixcinema.com | DNS (dominio no existe) | Reemplazar con dominio activo |
| 7 | `pelidrama.com` | https://pelidrama.com | DNS (dominio no existe) | Reemplazar con dominio activo |
| 8 | `pelilink2.com` | https://pelilink2.com | DNS (dominio no existe) | Reemplazar con dominio activo |
| 9 | `pelistv.com` | https://pelistv.com | DNS (dominio no existe) | Reemplazar con dominio activo |
| 10 | `pelisx.com` | https://pelisx.com | DNS (dominio no existe) | Reemplazar con dominio activo |

### SSL / TLS

| # | Dominio | URL Base | Error | Acción requerida |
|---|---------|----------|-------|-------------------|
| 1 | `pelis24.com` | https://pelis24.com | SSL/TLS (certificado no válido) | Renovar certificado o usar bypass |

### Errores HTTP

| # | Dominio | URL Base | Error | Acción requerida |
|---|---------|----------|-------|-------------------|
| 1 | `pelix.com` | https://pelix.com | HTTP 436 | Verificar causa del error 436 |

---

## Recomendaciones

### Proveedores que se deben mantener (activos):
- `cinecalidad.mx`
- `repelisplus.to`
- `pelisplus2.com`
- `cinelatino.com`
- `pelismart.com`
- `pelisonline.com`
- `pelislatino.com`
- `cinex.com`

### Proveedores que se deben reemplazar (DNS no válido):
Los 10 dominios con error DNS probablemente no existen más o no están configurados correctamente. Se recomienda buscar alternativas de los mismos servicios o reemplazarlos con otros proveedores activos.

### Proveedores que requieren intervención manual:
- `pelis24.com` - Renovar el certificado SSL
- `pelix.com` - Investigar el error 436

---

## Notas

- La prueba se ejecutó con un User-Agent de Chrome 120.
- Se estableció un timeout de 3 segundos por proveedor.
- Los errores de DNS indican que el dominio no puede resolverse en la red local.
- El error SSL en `pelis24.com` sugiere que el certificado ha caducado o es incompatible.
