import { Body, Controller, Post } from '@nestjs/common';
import { CollectService } from './collect.service';
import { CreateCollectDto } from './dto/create-collect.dto';

@Controller('collect')
export class CollectController {
  constructor(private readonly collectService: CollectService) {}
  @Post()
  createBetaUser(@Body() createCollectDto: CreateCollectDto) {
    return this.collectService.createBetaUser(createCollectDto);
  }
}
