Saray Salomé Ramírez Álvarez
Alejandro Josue Pérez Pérez
Luisa María Correa Salazar


El sistema permite registrar, consultar y administrar solicitudes de mantenimiento de equipos. Su funcionamiento comienza cuando el usuario ingresa los datos de una solicitud, como el código, el nombre del equipo, el tipo de equipo, las horas de trabajo y el nivel de afectación.
Una vez ingresada la información, el sistema valida que los campos obligatorios estén completos, que las horas sean mayores que cero, que el nivel de afectación esté entre 1 y 5 y que el código no se encuentre registrado anteriormente.

Después de validar los datos, el sistema determina automáticamente la prioridad de la solicitud según el nivel de afectación:
- Baja: niveles 1 y 2.
- Media: nivel 3.
- Alta: niveles 4 y 5.
También calcula el costo del mantenimiento teniendo en cuenta el tipo de equipo, la tarifa por hora y las horas de trabajo. Si la solicitud tiene prioridad alta, se aplica un recargo adicional del 15 % sobre el costo base.

Cuando la solicitud se registra correctamente, se almacena en un arreglo y se actualiza la información que aparece en la tabla, la lista de equipos y el resumen general.
Funcionalidades principales:

1. Registro de solicitudes: permite ingresar los datos de mantenimiento de cada equipo y guardarlos en el sistema.

2. Validación de información: verifica que los campos estén completos, que las horas sean válidas, que el nivel de afectación esté dentro del rango establecido y que no existan códigos repetidos.

3. Asignación de prioridades: clasifica automáticamente las solicitudes en prioridad baja, media o alta, según el nivel de afectación.

4. Cálculo de costos: calcula el valor del mantenimiento según el tipo de equipo y las horas de trabajo. Aplica un recargo del 15 % cuando la prioridad es alta.

5. Visualización de solicitudes: muestra las solicitudes registradas en una tabla con su código, equipo, horas, prioridad y costo.

6. Filtro por prioridad: permite consultar las solicitudes según su prioridad: todas, baja, media o alta.

7. Búsqueda por código: permite buscar una solicitud específica utilizando el código que se le asignó al registrarla.

8. Lista de equipos: muestra los nombres de los equipos que tienen solicitudes registradas.

9. Resumen general: presenta la cantidad total de solicitudes, las solicitudes con prioridad alta, las horas acumuladas y el costo total de los mantenimientos.

10. Limpiar registros: permite eliminar todas las solicitudes almacenadas y reiniciar la información mostrada en el sistema.