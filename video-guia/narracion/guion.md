# Guion de narración

Voz: **Paulina** (español), ritmo ~168 ppm. Tono: charla de profe, no lectura de manual.
Las marcas `[[slnc 300]]` son pausas de 300 ms que interpreta `say`.

## 01 · Intro
¿Nunca te pasó de abrir un proyecto Java y no saber por dónde empezar? [[slnc 350]] Bueno, esto es DB Musical. Una guía para armar un mantenedor con JavaFX y Oracle, paso a paso, y sin palabras raras.

## 02 · Capas
Antes de tocar código, mirá el mapa. [[slnc 250]] La vista muestra, el controller decide, el repository traduce los errores, y el DAO habla con Oracle. [[slnc 300]] El objeto instrumento viaja entre todos. Regla de oro: el controller nunca ve SQL.

## 03 · Docker
Primero, prender la base. [[slnc 250]] Entrás a la carpeta, corré docker compose up -d, y esperá a que diga healthy. [[slnc 300]] localhost, puerto mil quinientos veintiuno, servicio FREEPDB1, usuario system. El driver ojdbc ya viene en el pom.

## 04 · Conexión
Acá todos se tragan el error. [[slnc 300]] Si escribís arroba localhost, dos puntos, mil quinientos veintiuno, dos puntos, FREEPDB1, Java cree que es un SID. [[slnc 350]] Y el listener responde: no lo conozco. Con dos barras y una barra antes del nombre, conecta al toque.

## 05 · Tabla
Crear la tabla sin borrar nada: eso es idempotente. [[slnc 300]] Se intenta el CREATE, y si Oracle dice ORA cero cero novecientos cincuenta y cinco, ya existe, se ignora. [[slnc 300]] Cualquier otro error se relanza. Y ojo con el punto y coma del END.

## 06 · Modelo
Instrumento es el objeto que viaja entre capas. [[slnc 250]] ID, nombre, descripción, tipo y precio. Dos constructores normales, sin encadenamientos raros. [[slnc 300]] Y el precio con IVA se calcula acá: cien mil se vuelven ciento diecinueve mil. No lo guardamos en la base.

## 07 · DAO
El DAO es el cocinero: el único que escribe SQL. [[slnc 300]] La interfaz dice qué se puede hacer; la implementación dice cómo. Cuatro métodos: listar, crear, actualizar y eliminar. [[slnc 300]] Siempre con PreparedStatement y try with resources. Nada de armar el SQL a concatenaciones.

## 08 · Repository
El repository es el que se come el error. [[slnc 300]] Viene una SQLException con un ORA horrible, la intercepta, la deja guardada para debugging, y le tira al controller un mensaje limpio: no se pudo crear el instrumento. [[slnc 300]] El controller ni siquiera importa java punto sql.

## 09 · View
Y la pantalla: listar, crear, editar y eliminar. [[slnc 250]] La tabla muestra el precio con IVA como campo calculado. El botón Editar trae los datos al formulario, y el Guardar decide entre crear o actualizar. [[slnc 300]] Eliminar pregunta primero con un Alert; si cancelás, no se borra nada.

## 10 · Outro
Eso es todo. [[slnc 300]] La guía completa, con cada comando y cada trampa, está en G U I A punto M D. [[slnc 350]] Levantá Docker, corré la app, y a jugar. DB Musical, Duoc UC.
