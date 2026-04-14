import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Postagem } from "./entities/postagem.entity";
import { PostagemService } from "./services/postagem.service";
import { PostagemController } from "./controller/postagem.controller";
import { TemaService } from "../tema/services/tema.service";
import { TemaModule } from "../tema/tema.module";

@Module({
    imports: [TypeOrmModule.forFeature([Postagem]), TemaModule], // Importa o Postagem como uma entidade do TypeORM, e o TemaModule como um modulo para o Tema ser importado para o PostagemService
    providers: [PostagemService,TemaService], // Define o PostagemService como um provedor, e o TemaService para o PostagemService usar o TemaService
    controllers: [PostagemController], // Define o PostagemController como um controlador
    exports: [TypeOrmModule] // Exporta o TypeOrmModule
})
export class PostagemModule {}  // Exporta a classe PostagemModule