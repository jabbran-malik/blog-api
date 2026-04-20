import { Controller, Get, Post ,Body, UseGuards} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('users')
export class UsersController {
    constructor(private userService:UsersService){}
    @Get()
    getUsers(){
        return this.userService.getUsers()
    }
    @Post()
    createUser(@Body() body:CreateUserDto){
        return this.userService.createUser(body);
    }
}
