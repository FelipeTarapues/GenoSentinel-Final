import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { TumorTypesService } from './tumor-types.service';
import { TumorTypeInDto } from './dto/tumor-type-in.dto';
import { TumorTypeOutDto } from './dto/tumor-type-out.dto';

@ApiTags('tumor-types')
@Controller('tumor-types')
export class TumorTypesController {
  constructor(private readonly tumorTypesService: TumorTypesService) {}

  @Post('/crear')
  @ApiOperation({ summary: 'Crear un nuevo tipo de tumor' })
  @ApiResponse({
    status: 201,
    description: 'Tipo de tumor creado exitosamente',
    type: TumorTypeOutDto,
  })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  @ApiResponse({ status: 409, description: 'El tipo de tumor ya existe' })
  create(@Body() tumorTypeInDto: TumorTypeInDto): Promise<TumorTypeOutDto> {
    return this.tumorTypesService.create(tumorTypeInDto);
  }

  @Get('/obtener-todos')
  @ApiOperation({ summary: 'Obtener todos los tipos de tumor' })
  @ApiResponse({
    status: 200,
    description: 'Lista de tipos de tumor',
    type: [TumorTypeOutDto],
  })
  findAll(): Promise<TumorTypeOutDto[]> {
    return this.tumorTypesService.findAll();
  }

  @Get('/obtener/:id')
  @ApiOperation({ summary: 'Obtener un tipo de tumor por ID' })
  @ApiParam({
    name: 'id',
    description: 'ID del tipo de tumor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de tumor encontrado',
    type: TumorTypeOutDto,
  })
  @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
  findOne(@Param('id') id: string): Promise<TumorTypeOutDto> {
    return this.tumorTypesService.findOne(+id);
  }

  @Patch('/actualizar/:id')
  @ApiOperation({ summary: 'Actualizar un tipo de tumor' })
  @ApiParam({
    name: 'id',
    description: 'ID del tipo de tumor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de tumor actualizado exitosamente',
    type: TumorTypeOutDto,
  })
  @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
  @ApiResponse({ status: 409, description: 'El nombre ya existe' })
  update(
    @Param('id') id: string,
    @Body() tumorTypeInDto: TumorTypeInDto,
  ): Promise<TumorTypeOutDto> {
    return this.tumorTypesService.update(+id, tumorTypeInDto);
  }

  @Delete('/eliminar/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar un tipo de tumor' })
  @ApiParam({
    name: 'id',
    description: 'ID del tipo de tumor',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Tipo de tumor eliminado exitosamente',
  })
  @ApiResponse({ status: 404, description: 'Tipo de tumor no encontrado' })
  remove(@Param('id') id: string): Promise<{ message: string }> {
    return this.tumorTypesService.remove(+id);
  }
}