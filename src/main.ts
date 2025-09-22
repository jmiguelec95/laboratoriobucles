type Especialidad = "Medico de familia" | "Pediatra" | "Cardiólogo";

interface Pacientes {
  id: number;
  nombre: string;
  apellidos: string;
  sexo: string;
  temperatura: number;
  frecuenciaCardiaca: number;
  especialidad: Especialidad;
  edad: number;
}

const Pacientes: Pacientes[] = [
  {
    id: 1,
    nombre: "John",
    apellidos: "Doe",
    sexo: "Male",
    temperatura: 36.8,
    frecuenciaCardiaca: 80,
    especialidad: "Medico de familia",
    edad: 44,
  },
  {
    id: 2,
    nombre: "Jane",
    apellidos: "Doe",
    sexo: "Female",
    temperatura: 36.8,
    frecuenciaCardiaca: 70,
    especialidad: "Medico de familia",
    edad: 43,
  },
  {
    id: 3,
    nombre: "Junior",
    apellidos: "Doe",
    sexo: "Male",
    temperatura: 36.8,
    frecuenciaCardiaca: 90,
    especialidad: "Pediatra",
    edad: 8,
  },
  {
    id: 4,
    nombre: "Mary",
    apellidos: "Wien",
    sexo: "Female",
    temperatura: 36.8,
    frecuenciaCardiaca: 120,
    especialidad: "Medico de familia",
    edad: 20,
  },
  {
    id: 5,
    nombre: "Scarlett",
    apellidos: "Somez",
    sexo: "Female",
    temperatura: 36.8,
    frecuenciaCardiaca: 110,
    especialidad: "Cardiólogo",
    edad: 30,
  },
  {
    id: 6,
    nombre: "Brian",
    apellidos: "Kid",
    sexo: "Male",
    temperatura: 39.8,
    frecuenciaCardiaca: 80,
    especialidad: "Pediatra",
    edad: 11,
  },
];

const obtenPacientesAsignadosAPediatria = (
  paciente: Pacientes[]
): Pacientes[] => {
  const pacientesDePediatria: Pacientes[] = []; 
  for (let i = 0; i < paciente.length; i++) {
    if (paciente[i].especialidad === "Pediatra") {
      pacientesDePediatria.push(paciente[i]); 
    }
  }
  return pacientesDePediatria; 
}
console.log(obtenPacientesAsignadosAPediatria(Pacientes));

const obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios = (
  paciente: Pacientes[]
): Pacientes[] => {
    const pacientesDePediatriaYMenoresDeDiez: Pacientes[] = [];
    for (let i = 0; i < paciente.length; i++) {
        if (paciente[i].especialidad === "Pediatra" && paciente[i].edad < 10) {
            pacientesDePediatriaYMenoresDeDiez.push(paciente[i]);
        }
    }
    return pacientesDePediatriaYMenoresDeDiez;
};

console.log(obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios(Pacientes));

const activarProtocoloUrgencia = (paciente: Pacientes[]): boolean => {
  let activarProctolo = false;
    for (let i = 0; i < paciente.length; i++) {
        if (paciente[i].temperatura > 39 && paciente[i].frecuenciaCardiaca > 100) {
            activarProctolo = true;
        }
    }
  return activarProctolo;
};

console.log(activarProtocoloUrgencia(Pacientes));

const reasignaPacientesAMedicoFamilia = (
  paciente: Pacientes[]
): Pacientes[] => {
  for (let i = 0; i < paciente.length; i++) {
    if (paciente[i].especialidad === "Pediatra") {
        paciente[i].especialidad = "Medico de familia";
    }
  } return paciente;
};

reasignaPacientesAMedicoFamilia(Pacientes);
console.log(Pacientes);

const HayPacientesDePediatria = (pacientes: Pacientes[]): boolean => {
  for (let i = 0; i < pacientes.length; i++) {
    if (pacientes[i].especialidad === "Pediatra") {
      return true;
    }
  }
  return false;
};
console.log(HayPacientesDePediatria(Pacientes));

interface NumeroPacientesPorEspecialidad {
  medicoDeFamilia: number;
  pediatria: number;
  cardiologia: number;
}

const cuentaPacientesPorEspecialidad = (
  paciente: Pacientes[]
): NumeroPacientesPorEspecialidad => {
    const PacientesPorEspecialidad : NumeroPacientesPorEspecialidad = {
        medicoDeFamilia: 0,
        pediatria: 0,
        cardiologia: 0
    };
    for (let i = 0; i < paciente.length; i++) {
    if (paciente[i].especialidad === "Medico de familia") {
      PacientesPorEspecialidad.medicoDeFamilia++;
    } else if (paciente[i].especialidad === "Pediatra") {
      PacientesPorEspecialidad.pediatria++;
    } else if (paciente[i].especialidad === "Cardiólogo") {
      PacientesPorEspecialidad.cardiologia++;
    }
  }
  return PacientesPorEspecialidad;
};

console.log(cuentaPacientesPorEspecialidad(Pacientes));