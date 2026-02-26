import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import type { Car, CreateCar } from 'src/models/car.model';

@Controller('cars')
export class CarsController {
    constructor(private readonly carsService:CarsService){}
    @Get()
    getAllCars(){
        return this.carsService.findAllCars();
    }

    @Get(":id")
    getCarsById(@Param('id', ParseIntPipe) id: number){
        const car = this.carsService.getCarById(id);
        return car
    }

    @Post()
    createCar(@Body() body: CreateCar) {
        const result = this.carsService.createCar(body)
        return result;
    }

    @Put(":id")
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: CreateCar
    ) {
        const result = this.carsService.updateCar(id, body);
        return result;
    }

    @Delete(":id")
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        this.carsService.deleteCar(id);
        return { message: `car ${id} deleted`}
    }
}
