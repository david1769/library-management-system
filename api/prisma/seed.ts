import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const genres = [
  { name: "Fantasy" },
  { name: "Mystery" },
  { name: "Science Fiction" },
  { name: "Historical Fiction" },
];

const books = [
  { title: "The Moonlit Archive", author: "Avery Quinn", isbn: "9780000000001", publishedYear: 2018, genre: "Fantasy" },
  { title: "A Map of Ember", author: "Riley Morgan", isbn: "9780000000002", publishedYear: 2020, genre: "Fantasy" },
  { title: "The Glass Orchard", author: "Jordan Lee", isbn: "9780000000003", publishedYear: 2016, genre: "Fantasy" },
  { title: "The Last Spellwright", author: "Casey Rowan", isbn: "9780000000004", publishedYear: 2022, genre: "Fantasy" },
  { title: "The Clockmaker's Clue", author: "Taylor Reed", isbn: "9780000000005", publishedYear: 2019, genre: "Mystery" },
  { title: "Secrets on Harbor Street", author: "Morgan Ellis", isbn: "9780000000006", publishedYear: 2017, genre: "Mystery" },
  { title: "The Vanishing Portrait", author: "Jamie Park", isbn: "9780000000007", publishedYear: 2021, genre: "Mystery" },
  { title: "A Quiet Room", author: "Sam Bell", isbn: "9780000000008", publishedYear: 2015, genre: "Mystery" },
  { title: "Orbit of the Blue Sun", author: "Robin Vale", isbn: "9780000000009", publishedYear: 2023, genre: "Science Fiction" },
  { title: "Signal from Europa", author: "Alex Mercer", isbn: "9780000000010", publishedYear: 2014, genre: "Science Fiction" },
  { title: "The Terraformers' Wake", author: "Drew Chen", isbn: "9780000000011", publishedYear: 2020, genre: "Science Fiction" },
  { title: "Tomorrow's Quiet City", author: "Skylar James", isbn: "9780000000012", publishedYear: 2018, genre: "Science Fiction" },
  { title: "Letters from the Silk Road", author: "Emery Blake", isbn: "9780000000013", publishedYear: 2016, genre: "Historical Fiction" },
  { title: "The Winter Cartographer", author: "Ari Bennett", isbn: "9780000000014", publishedYear: 2021, genre: "Historical Fiction" },
  { title: "A Lantern in the Harbor", author: "Cameron Wells", isbn: "9780000000015", publishedYear: 2019, genre: "Historical Fiction" },
  { title: "The Weaver's Promise", author: "Finley Hart", isbn: "9780000000016", publishedYear: 2013, genre: "Historical Fiction" },
];

async function main() {
  const genreRecords = new Map<string, number>();

  for (const genre of genres) {
    const record = await prisma.genre.upsert({
      where: { name: genre.name },
      update: {},
      create: genre,
    });
    genreRecords.set(record.name, record.id);
  }

  for (const book of books) {
    const genreId = genreRecords.get(book.genre);
    if (genreId === undefined) {
      throw new Error(`Missing seeded genre: ${book.genre}`);
    }

    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        genreId,
      },
      create: {
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        publishedYear: book.publishedYear,
        genreId,
      },
    });
  }
}

main()
  .catch((error: unknown) => {
    console.error("Failed to seed the database:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
