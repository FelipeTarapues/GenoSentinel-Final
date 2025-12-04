import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { PatientInDto } from './dto/patient-in.dto';
import { PatientOutDto } from './dto/patient-out.dto';

@ApiTags('patients')
@Controller('patients')
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Post('/crear')
  @ApiOperation({ summary: 'Crear un nuevo paciente' })
  @ApiResponse({status: 201,description: 'Paciente creado exitosamente',type: PatientOutDto,})
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 409, description: 'Error al crear el paciente' })
  create(@Body() patientInDto: PatientInDto): Promise<PatientOutDto> {
    return this.patientsService.create(patientInDto);
  }

  @Get('/obtener-todos')
  @ApiOperation({ summary: 'Obtener todos los pacientes' })
  @ApiQuery({
    name: 'status',
    required: false,
    description: 'Filtrar por status',
    example: 'Activo',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de pacientes',
    type: [PatientOutDto],
  })
  findAll(@Query('status') status?: string): Promise<PatientOutDto[]> {
    if (status) {
      return this.patientsService.findByStatus(status);
    }
    return this.patientsService.findAll();
  }

  @Get('/obtener/:id')
  @ApiOperation({ summary: 'Obtener un paciente por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente encontrado',
    type: PatientOutDto,
  })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  findOne(@Param('id') id: string): Promise<PatientOutDto> {
    return this.patientsService.findOne(id);
  }

  @Patch('/actualizar/:id')
  @ApiOperation({ summary: 'Actualizar un paciente' })
  @ApiParam({
    name: 'id',
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente actualizado exitosamente',
    type: PatientOutDto,
  })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  update(
    @Param('id') id: string,
    @Body() patientInDto: PatientInDto,
  ): Promise<PatientOutDto> {
    return this.patientsService.update(id, patientInDto);
  }

  @Delete('/eliminar/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Desactivar un paciente (soft delete)',
    description: 'Cambia el status del paciente a Inactivo',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID del paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Paciente desactivado exitosamente',
  })
  @ApiResponse({ status: 404, description: 'Paciente no encontrado' })
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.patientsService.remove(id);
  }
}