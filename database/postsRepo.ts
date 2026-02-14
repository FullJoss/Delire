export class PostRepository {
  findById(id: number) {
    return allPost.find((a) => a.id == id);
  }

  findAll() {
    return allPost;
  }

  save(post: { id: number; label: string; author: number }) {
    allPost.push(post);
  }
}

const allPost = [
  {
    id: 1,
    label: "Coucou, Latsnainy n andro !",
    author: 4,
  },
  {
    id: 2,
    label: "Mtaingina telepherique e !",
    author: 2,
  },
  {
    id: 3,
    label: "Lasa millionnaire e, roue de la fortune airtel :D",
    author: 1,
  },
];
