import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TumorType } from './entities/tumor-type.entity';
import { TumorTypeInDto } from './dto/tumor-type-in.dto';
import { TumorTypeOutDto } from './dto/tumor-type-out.dto';

@Injectable()
export class TumorTypesService {
  constructor(
    @InjectRepository(TumorType)
    private readonly tumorTypeRepository: Repository<TumorType>,
  ) {}

  async create(tumorTypeInDto: TumorTypeInDto): Promise<TumorTypeOutDto> {
    // Verificar si ya existe un tumor con el mismo nombre
    const existingTumor = await this.tumorTypeRepository.findOne({
      where: { name: tumorTypeInDto.name },
    });

    if (existingTumor) {
      throw new ConflictException(
        `Ya existe un tipo de tumor con el nombre "${tumorTypeInDto.name}"`,
      );
    }

    const tumorType = this.tumorTypeRepository.create(tumorTypeInDto);

    try {
      const savedTumorType = await this.tumorTypeRepository.save(tumorType);
      return TumorTypeOutDto.fromEntity(savedTumorType);
    } catch (error) {
      throw new ConflictException('Error al crear el tipo de tumor');
    }
  }

  async findAll(): Promise<TumorTypeOutDto[]> {
    const tumorTypes = await this.tumorTypeRepository.find({
      order: {
        name: 'ASC',
      },
    });

    return tumorTypes.map((tumorType) =>
      TumorTypeOutDto.fromEntity(tumorType),
    );
  }

  async findOne(id: number): Promise<TumorTypeOutDto> {
    const tumorType = await this.tumorTypeRepository.findOne({
      where: { id },
    });

    if (!tumorType) {
      throw new NotFoundException(`Tipo de tumor con ID ${id} no encontrado`);
    }

    return TumorTypeOutDto.fromEntity(tumorType);
  }

  async update(
    id: number,
    tumorTypeInDto: TumorTypeInDto,
  ): Promise<TumorTypeOutDto> {
    const tumorType = await this.tumorTypeRepository.findOne({
      where: { id },
    });

    if (!tumorType) {
      throw new NotFoundException(`Tipo de tumor con ID ${id} no encontrado`);
    }

    // Verificar si el nuevo nombre ya existe (excepto el actual)
    if (tumorTypeInDto.name && tumorTypeInDto.name !== tumorType.name) {
      const existingTumor = await this.tumorTypeRepository.findOne({
        where: { name: tumorTypeInDto.name },
      });

      if (existingTumor) {
        throw new ConflictException(
          `Ya existe un tipo de tumor con el nombre "${tumorTypeInDto.name}"`,
        );
      }
    }

    Object.assign(tumorType, tumorTypeInDto);

    const updatedTumorType = await this.tumorTypeRepository.save(tumorType);
    return TumorTypeOutDto.fromEntity(updatedTumorType);
  }

  async remove(id: number): Promise<{ message: string }> {
    const tumorType = await this.tumorTypeRepository.findOne({
      where: { id },
    });

    if (!tumorType) {
      throw new NotFoundException(`Tipo de tumor con ID ${id} no encontrado`);
    }

    await this.tumorTypeRepository.remove(tumorType);

    return {
      message: `Tipo de tumor "${tumorType.name}" eliminado exitosamente`,
    };
  }
}