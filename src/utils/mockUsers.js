export const mockUsers = [
  {
    id: 1,
    username: "lucia",
    password: "1234",
    profile: {
      name: "Lucía Martín Ortega",
      email: "lucia.martin@relatosdepapel.es",
      phone: "+34 612 345 678",
      address: "Calle de las Huertas, 14, 28014 Madrid",
      memberSince: "2023",
      favoriteGenre: "Realismo mágico"
    },
    recentOrders: [
      {
        id: "RP-2026-0112",
        date: "2026-12-02",
        status: "entregado",
        total: 42.80,
        items: [
          { name: "Cien años de soledad", author: "Gabriel García Márquez", quantity: 1, price: 22.90 },
          { name: "La sombra del viento", author: "Carlos Ruiz Zafón", quantity: 1, price: 19.90 }
        ]
      },
      {
        id: "RP-2026-0105",
        date: "2026-11-20",
        status: "en_proceso",
        total: 21.90,
        items: [
          { name: "Patria", author: "Fernando Aramburu", quantity: 1, price: 21.90 }
        ]
      },
      {
        id: "RP-2026-0098",
        date: "2026-11-05",
        status: "entregado",
        total: 44.40,
        items: [
          { name: "Nada", author: "Carmen Laforet", quantity: 2, price: 12.95 },
          { name: "Rayuela", author: "Julio Cortázar", quantity: 1, price: 18.50 }
        ]
      },
      {
        id: "RP-2026-0087",
        date: "2026-10-14",
        status: "entregado",
        total: 25.90,
        items: [
          { name: "El nombre de la rosa", author: "Umberto Eco", quantity: 1, price: 14.95 },
          { name: "1984", author: "George Orwell", quantity: 1, price: 10.95 }
        ]
      },
      {
        id: "RP-2026-0071",
        date: "2026-09-28",
        status: "entregado",
        total: 24.90,
        items: [
          { name: "Don Quijote de la Mancha", author: "Miguel de Cervantes", quantity: 1, price: 24.90 }
        ]
      }
    ]
  },
  {
    id: 2,
    username: "marcos",
    password: "1234",
    profile: {
      name: "Marcos Gil Navarro",
      email: "marcos.gil@relatosdepapel.es",
      phone: "+34 698 765 432",
      address: "Avenida de la Constitución, 3, 41004 Sevilla",
      memberSince: "2024",
      favoriteGenre: "Novela histórica"
    },
    recentOrders: [
      {
        id: "RP-2026-0118",
        date: "2026-12-08",
        status: "pendiente",
        total: 33.45,
        items: [
          { name: "La casa de los espíritus", author: "Isabel Allende", quantity: 1, price: 19.95 },
          { name: "Ficciones", author: "Jorge Luis Borges", quantity: 1, price: 13.50 }
        ]
      },
      {
        id: "RP-2026-0093",
        date: "2026-11-11",
        status: "entregado",
        total: 21.90,
        items: [
          { name: "1984", author: "George Orwell", quantity: 2, price: 10.95 }
        ]
      },
      {
        id: "RP-2026-0080",
        date: "2026-10-02",
        status: "entregado",
        total: 34.85,
        items: [
          { name: "Patria", author: "Fernando Aramburu", quantity: 1, price: 21.90 },
          { name: "Nada", author: "Carmen Laforet", quantity: 1, price: 12.95 }
        ]
      }
    ]
  },
  {
    id: 3,
    username: "ana",
    password: "1234",
    profile: {
      name: "Ana Torres Ruiz",
      email: "ana.torres@relatosdepapel.es",
      phone: "+34 655 112 233",
      address: "Calle Mayor, 22, 26001 Logroño",
      memberSince: "2025",
      favoriteGenre: "Cuento"
    },
    recentOrders: [
      {
        id: "RP-2026-0121",
        date: "2026-12-10",
        status: "en_proceso",
        total: 46.95,
        items: [
          { name: "El nombre de la rosa", author: "Umberto Eco", quantity: 1, price: 14.95 },
          { name: "Rayuela", author: "Julio Cortázar", quantity: 1, price: 18.50 },
          { name: "Ficciones", author: "Jorge Luis Borges", quantity: 1, price: 13.50 }
        ]
      },
      {
        id: "RP-2026-0109",
        date: "2026-11-25",
        status: "entregado",
        total: 19.90,
        items: [
          { name: "La sombra del viento", author: "Carlos Ruiz Zafón", quantity: 1, price: 19.90 }
        ]
      }
    ]
  }
];