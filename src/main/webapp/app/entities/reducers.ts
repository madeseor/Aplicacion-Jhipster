import region from 'app/entities/region/region.reducer';
import pais from 'app/entities/pais/pais.reducer';
import direccion from 'app/entities/direccion/direccion.reducer';
import departamento from 'app/entities/departamento/departamento.reducer';
import tarea from 'app/entities/tarea/tarea.reducer';
import empleado from 'app/entities/empleado/empleado.reducer';
import trabajo from 'app/entities/trabajo/trabajo.reducer';
import contrato from 'app/entities/contrato/contrato.reducer';
import pasajero from 'app/entities/pasajero/pasajero.reducer';
import reserva from 'app/entities/reserva/reserva.reducer';
import vuelo from 'app/entities/vuelo/vuelo.reducer';
import asiento from 'app/entities/asiento/asiento.reducer';
/* jhipster-needle-add-reducer-import - JHipster will add reducer here */

const entitiesReducers = {
  region,
  pais,
  direccion,
  departamento,
  tarea,
  empleado,
  trabajo,
  contrato,
  pasajero,
  reserva,
  vuelo,
  asiento,
  /* jhipster-needle-add-reducer-combine - JHipster will add reducer here */
};

export default entitiesReducers;
