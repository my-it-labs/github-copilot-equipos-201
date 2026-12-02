cat > .github/copilot-instructions.md <<'EOF'
# Teatralia: instrucciones para Copilot

Plataforma SaaS de venta de entradas. El código está en `teatralia/`: API Fastify + PostgreSQL (`services/api`),
pasarela emulada (`services/payments`), correo por cola BullMQ (`services/notifier`) y apps React (`apps/`).

## Convenciones

- Importes: enteros en céntimos (`price_cents`, `total_cents`). Nunca euros con decimales. Comisión en puntos básicos (`commission_bps`: 750 = 7,5 %).
- Ids con prefijo: promotores `TN-FARO`, recintos `VN-FARO`, eventos `EV-FARO-0042`, pedidos `PED-2026-0107`, reembolsos `RE-PED-2026-0107-1`, incidencias `INC-0001`.

- Ids de la ruta: valida el formato con una expresión regular de su prefijo (`^VN-…`, `^INC-\d{4}$`…) antes de consultar; si no casa, `HttpError(400, 'id de … no válido')`.

- SQL siempre parametrizado (`pool.query(sql, [valores])` con `$1`, `$2`…). Nunca valores concatenados en el SQL. Sin `SELECT *` en endpoints nuevos.
- Backoffice: el promotor sale de `adminOf(req)` y toda consulta filtra por su `tenant_id`. Lo que es de otro promotor responde 404, igual que lo que no existe.
- Errores de la API: `throw new HttpError(status, 'mensaje')` de `services/api/src/errors.ts`.
- Mensajes al usuario en español, en minúscula y sin punto final (`'pedido no encontrado'`).

Devoluciones: la fuente de verdad es teatralia/docs/politica-devoluciones.md; cualquier cambio en refunds.ts se contrasta con ellaDevoluciones: la fuente de verdad es teatralia/docs/politica-devoluciones.md; cualquier cambio en refunds.ts se contrasta con ella