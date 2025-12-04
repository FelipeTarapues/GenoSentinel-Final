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
import { ClinicalRecordsService } from './clinical-records.services';
import { ClinicalRecordInDto } from './dto/clinical-record-in.dto';
import { ClinicalRecordOutDto } from './dto/clinical-record-out.dto';

@ApiTags('clinical-records')
@Controller('clinical-records')
export class ClinicalRecordsController {
  constructor(
    private readonly clinicalRecordsService: ClinicalRecordsService,
  ) {}

  @Post('/crear')
  @ApiOperation({ summary: 'Crear una nueva historia clínica' })
  @ApiResponse({
    status: 201,
    description: 'Historia clínica creada exitosamente',
    type: ClinicalRecordOutDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos o referencias no encontradas' })
  @ApiResponse({ status: 409, description: 'Error al crear la historia clínica' })
  create(
    @Body() clinicalRecordInDto: ClinicalRecordInDto,
  ): Promise<ClinicalRecordOutDto> {
    return this.clinicalRecordsService.create(clinicalRecordInDto);
  }

  @Get('/obtener-todos')
  @ApiOperation({ summary: 'Obtener todas las historias clínicas' })
  @ApiQuery({
    name: 'patientId',
    required: false,
    description: 'Filtrar por ID de paciente',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de historias clínicas',
    type: [ClinicalRecordOutDto],
  })
  findAll(
    @Query('patientId') patientId?: string,
  ): Promise<ClinicalRecordOutDto[]> {
    if (patientId) {
      return this.clinicalRecordsService.findByPatient(patientId);
    }
    return this.clinicalRecordsService.findAll();
  }

  @Get('/obtener/:id')
  @ApiOperation({ summary: 'Obtener una historia clínica por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la historia clínica',
    example: '650e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Historia clínica encontrada',
    type: ClinicalRecordOutDto,
  })
  @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
  findOne(@Param('id') id: string): Promise<ClinicalRecordOutDto> {
    return this.clinicalRecordsService.findOne(id);
  }

  @Patch('/actualizar/:id')
  @ApiOperation({ summary: 'Actualizar una historia clínica' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la historia clínica',
    example: '650e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Historia clínica actualizada exitosamente',
    type: ClinicalRecordOutDto,
  })
  @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
  @ApiResponse({ status: 400, description: 'Referencias no encontradas' })
  update(
    @Param('id') id: string,
    @Body() clinicalRecordInDto: ClinicalRecordInDto,
  ): Promise<ClinicalRecordOutDto> {
    return this.clinicalRecordsService.update(id, clinicalRecordInDto);
  }

  @Delete('/eliminar/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar una historia clínica' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la historia clínica',
    example: '650e8400-e29b-41d4-a716-446655440001',
  })
  @ApiResponse({
    status: 200,
    description: 'Historia clínica eliminada exitosamente',
  })
  @ApiResponse({ status: 404, description: 'Historia clínica no encontrada' })
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.clinicalRecordsService.remove(id);
  }
}