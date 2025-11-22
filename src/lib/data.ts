export type DogType = 'floofy' | 'poop_face';

export interface Dog {
    id: string;
    name: string;
    breed: string;
    image: string;
    type: DogType;
    age: number;
    bio: string;
}

export const dogs: Dog[] = [
    {
        id: '1',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-1.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Feeling cute, might delete later.',
    },
    {
        id: '2',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-2.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'I smell cheese. Give me the cheese.',
    },
    {
        id: '3',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-3.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Fresh from the groomer!',
    },
    {
        id: '4',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-4.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'Did someone say "vet"?',
    },
    {
        id: '5',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-5.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Maximum fluff activated.',
    },
    {
        id: '6',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-6.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'I am judging you silently.',
    },
    {
        id: '7',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-7.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Ready for my close-up!',
    },
    {
        id: '8',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-8.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'Monday morning mood.',
    },
    {
        id: '9',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-9.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Wind in my hair, don\'t care.',
    },
    {
        id: '10',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-10.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'What do you mean "no more treats"?',
    },
    {
        id: '11',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-11.jpg',
        type: 'floofy',
        age: 3,
        bio: 'Just being adorable, as usual.',
    },
    {
        id: '12',
        name: 'Scout',
        breed: 'Cavachon',
        image: '/images/Scout-12.jpg',
        type: 'poop_face',
        age: 3,
        bio: 'I saw a squirrel and it got away.',
    },
];
