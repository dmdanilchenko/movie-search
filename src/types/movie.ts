export interface Movie {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
    Type: string;
}

export interface FullMovie {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
    Type: string;
    Genre: string;
    Director: string;
    Plot: string;
    Actors: string;
    Awards: string
    Country: string
    Language: string
    Production: string
    Ratings: { Source: string; Value: string }[]
    imdbRating: string
    imdbVotes: string
}