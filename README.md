# DB Musical

## Datos de conexión para tu cliente o app

- Host: localhost
- Puerto: 1521
- Service Name: FREEPDB1
- Usuario: system
- Contraseña: la definida en TuPassword123

## Docker

- docker compose up -d
- docker compose down
- docker exec -it oracle-free sqlplus system/TuPassword123@//localhost:1521/FREEPDB1

# DB

- Intrumento
  - id
  - nombre
  - descripcion
  - tipo (viento, cuerda, cuenda_frotada, percusivo, etc...)
  - precio (CLP)