import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import {Livro} from './livro.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: Livro = {
    isbn: '123',
    titulo: 'Nunca desista dos seus sonhos',
    sinopse: 'Livro do Obas',
    paginas: '200',
    data_lancamento: '01/01/2001',
    autor: [
      {nome: 'obas Prime', email: 'obasprime@gmail.com'}
    ],
    categoria: [
      {nome: 'automotiva'}
    ],
    editora: {nome: 'erica', site: 'editoraerica.com'}
  }  
  livrosLista: Livro[] = [
  {
    isbn: '124',
    titulo: 'O Poder do Hábito',
    sinopse: 'Como os hábitos moldam nossa vida.',
    paginas: '300',
    data_lancamento: '10/02/2012',
    autor: [{nome: 'Charles Duhigg', email: 'charles@gmail.com'}],
    categoria: [{nome: 'autoajuda'}],
    editora: {nome: 'Objetiva', site: 'objetiva.com.br'}
  },
  {
    isbn: '125',
    titulo: 'Pai Rico, Pai Pobre',
    sinopse: 'Educação financeira para a vida.',
    paginas: '250',
    data_lancamento: '01/03/1997',
    autor: [{nome: 'Robert Kiyosaki', email: 'robert@gmail.com'}],
    categoria: [{nome: 'finanças'}],
    editora: {nome: 'Alta Books', site: 'altabooks.com.br'}
  },
  {
    isbn: '126',
    titulo: 'O Alquimista',
    sinopse: 'Uma jornada de autodescoberta.',
    paginas: '200',
    data_lancamento: '01/01/1988',
    autor: [{nome: 'Paulo Coelho', email: 'paulo@gmail.com'}],
    categoria: [{nome: 'ficção'}],
    editora: {nome: 'Rocco', site: 'rocco.com.br'}
  },
  {
    isbn: '127',
    titulo: 'Dom Casmurro',
    sinopse: 'Clássico da literatura brasileira.',
    paginas: '220',
    data_lancamento: '01/01/1899',
    autor: [{nome: 'Machado de Assis', email: 'machado@gmail.com'}],
    categoria: [{nome: 'romance'}],
    editora: {nome: 'Globo', site: 'globolivros.com.br'}
  },
  {
    isbn: '128',
    titulo: '1984',
    sinopse: 'Distopia sobre vigilância e controle.',
    paginas: '328',
    data_lancamento: '08/06/1949',
    autor: [{nome: 'George Orwell', email: 'orwell@gmail.com'}],
    categoria: [{nome: 'ficção'}],
    editora: {nome: 'Companhia das Letras', site: 'companhiadasletras.com.br'}
  },
  {
    isbn: '129',
    titulo: 'A Revolução dos Bichos',
    sinopse: 'Fábula política.',
    paginas: '152',
    data_lancamento: '17/08/1945',
    autor: [{nome: 'George Orwell', email: 'orwell@gmail.com'}],
    categoria: [{nome: 'ficção'}],
    editora: {nome: 'Companhia das Letras', site: 'companhiadasletras.com.br'}
  },
  {
    isbn: '130',
    titulo: 'Código Limpo',
    sinopse: 'Boas práticas de programação.',
    paginas: '464',
    data_lancamento: '01/08/2008',
    autor: [{nome: 'Robert C. Martin', email: 'unclebob@gmail.com'}],
    categoria: [{nome: 'tecnologia'}],
    editora: {nome: 'Prentice Hall', site: 'prenticehall.com'}
  },
  {
    isbn: '131',
    titulo: 'O Hobbit',
    sinopse: 'A aventura de Bilbo Bolseiro.',
    paginas: '310',
    data_lancamento: '21/09/1937',
    autor: [{nome: 'J.R.R. Tolkien', email: 'tolkien@gmail.com'}],
    categoria: [{nome: 'fantasia'}],
    editora: {nome: 'HarperCollins', site: 'harpercollins.com'}
  },
  {
    isbn: '132',
    titulo: 'Senhor dos Anéis',
    sinopse: 'Uma épica jornada pela Terra Média.',
    paginas: '1000',
    data_lancamento: '29/07/1954',
    autor: [{nome: 'J.R.R. Tolkien', email: 'tolkien@gmail.com'}],
    categoria: [{nome: 'fantasia'}],
    editora: {nome: 'HarperCollins', site: 'harpercollins.com'}
  },
  {
    isbn: '133',
    titulo: 'Harry Potter e a Pedra Filosofal',
    sinopse: 'O início da saga de Harry Potter.',
    paginas: '264',
    data_lancamento: '26/06/1997',
    autor: [{nome: 'J.K. Rowling', email: 'jk@gmail.com'}],
    categoria: [{nome: 'fantasia'}],
    editora: {nome: 'Rocco', site: 'rocco.com.br'}
  },
  {
    isbn: '134',
    titulo: 'A Culpa é das Estrelas',
    sinopse: 'Uma história emocionante de amor.',
    paginas: '288',
    data_lancamento: '10/01/2012',
    autor: [{nome: 'John Green', email: 'john@gmail.com'}],
    categoria: [{nome: 'romance'}],
    editora: {nome: 'Intrínseca', site: 'intrinseca.com.br'}
  },
  {
    isbn: '135',
    titulo: 'Mindset',
    sinopse: 'A nova psicologia do sucesso.',
    paginas: '320',
    data_lancamento: '01/01/2006',
    autor: [{nome: 'Carol Dweck', email: 'carol@gmail.com'}],
    categoria: [{nome: 'psicologia'}],
    editora: {nome: 'Objetiva', site: 'objetiva.com.br'}
  },
  {
    isbn: '136',
    titulo: 'Os Segredos da Mente Milionária',
    sinopse: 'Como enriquecer mudando sua mentalidade.',
    paginas: '176',
    data_lancamento: '01/01/2005',
    autor: [{nome: 'T. Harv Eker', email: 'eker@gmail.com'}],
    categoria: [{nome: 'finanças'}],
    editora: {nome: 'Sextante', site: 'sextante.com.br'}
  },
  {
    isbn: '137',
    titulo: 'O Pequeno Príncipe',
    sinopse: 'Uma fábula sobre a vida e o amor.',
    paginas: '96',
    data_lancamento: '06/04/1943',
    autor: [{nome: 'Antoine de Saint-Exupéry', email: 'antoine@gmail.com'}],
    categoria: [{nome: 'infantil'}],
    editora: {nome: 'Agir', site: 'agir.com.br'}
  },
  {
    isbn: '138',
    titulo: 'Sapiens',
    sinopse: 'Uma breve história da humanidade.',
    paginas: '450',
    data_lancamento: '01/01/2011',
    autor: [{nome: 'Yuval Noah Harari', email: 'harari@gmail.com'}],
    categoria: [{nome: 'história'}],
    editora: {nome: 'L&PM', site: 'lpm.com.br'}
  },
  {
    isbn: '139',
    titulo: 'Hábitos Atômicos',
    sinopse: 'Pequenas mudanças, grandes resultados.',
    paginas: '320',
    data_lancamento: '16/10/2018',
    autor: [{nome: 'James Clear', email: 'james@gmail.com'}],
    categoria: [{nome: 'autoajuda'}],
    editora: {nome: 'Alta Life', site: 'altalife.com.br'}
  },
  {
    isbn: '140',
    titulo: 'O Código Da Vinci',
    sinopse: 'Mistério envolvendo arte e religião.',
    paginas: '454',
    data_lancamento: '18/03/2003',
    autor: [{nome: 'Dan Brown', email: 'dan@gmail.com'}],
    categoria: [{nome: 'suspense'}],
    editora: {nome: 'Arqueiro', site: 'arqueiro.com.br'}
  },
  {
    isbn: '141',
    titulo: 'Anjos e Demônios',
    sinopse: 'Thriller envolvendo ciência e religião.',
    paginas: '616',
    data_lancamento: '01/05/2000',
    autor: [{nome: 'Dan Brown', email: 'dan@gmail.com'}],
    categoria: [{nome: 'suspense'}],
    editora: {nome: 'Arqueiro', site: 'arqueiro.com.br'}
  },
  {
    isbn: '142',
    titulo: 'O Silmarillion',
    sinopse: 'Histórias da Terra Média.',
    paginas: '365',
    data_lancamento: '15/09/1977',
    autor: [{nome: 'J.R.R. Tolkien', email: 'tolkien@gmail.com'}],
    categoria: [{nome: 'fantasia'}],
    editora: {nome: 'HarperCollins', site: 'harpercollins.com'}
  },
  {
    isbn: '143',
    titulo: 'It: A Coisa',
    sinopse: 'Terror em uma pequena cidade.',
    paginas: '1100',
    data_lancamento: '15/09/1986',
    autor: [{nome: 'Stephen King', email: 'king@gmail.com'}],
    categoria: [{nome: 'terror'}],
    editora: {nome: 'Suma', site: 'sumadeletras.com.br'}
  }
];
 
  

}
