import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string{
        return 'MEOV'
    }
       public introduce(): string{
        return 'Hi, my name is Tom.'
    }
}
