let input = "bvobbvbvbrrvvoorrrvbvvbvvgvvogbgvgobrooorbvobbvvrvvrorgorbvovvgorvbbvbrbvovvrorbgvvvbvoboggovogrgvovbvgovrrbgbrborovvbgbobbovvrbgggbvorvvvvbbooovrbbvovvvgvboovbvovvvbrbovrvrbvvgogobvobbbvovovobovgrbrrvbovogvrbggbrvgrbobgvoovvbovbvvvvobbooorbbrovrbgvvrvrorgovgbvvoroorbvrgoggrrgobvvvbogbvvorovvrroooorgovgrvvovbvbvborrvobvbvbgvovrorbrggvbgvvogovovrbrvbovbvvbbbvvggvobvbvgrbbbgvbgbgvgvvbrbgvvrvorvooobboggrvgoovvvobgvvbvrvvbbbobovbobbovbovvovvrogoovvobborrbborbrobbbbggrorrrgvbvooogvvvvovvvvgbobrrvbbbgbbgbgbovbvvvobvovorbooobrbvbbovvbbbovbrvrgvbovrobgbroovrrogrrbgrbobovbvogoogvvvogorvvvgovovbrbvbrvvrrrogbovooogbgvvovvvvbogorgvovvvogoobobvvogbroobvovobobbvvbobrbovgogovrrbrgvrbggbvbbovooobovrvvvbgbvovvoobbgbvgbororvobbrobgovobvbbvvvvvogbvvvorbvrggovvovbbgvrvbrbbbboorooobbbgrvobvbvbrbgvvgbrrvbovoovvrrobrvggbborvbvbvoobgvvvborbvvrvorogbovoroorobrvvoogovobogvoogvbvbvvbbvgogvgrorgovbobbgoobbobbgrvgoorvbgvbrrvovovgvbvrrrgbovoobvvbbgobbrogoorrrbovggvvrvrbbbbrrvbvoovbvrvrrvogvrvbrrvovbobrvbvvrvvrggvbvogovvbrbvbobvvobrbogorgobbovoboorbrvogobrooobo"
// roygbvroygbv
let waypoints = [
    [ 6, 1, 2, 3, 4, 5 ],
    [ 5, 6, 1, 2, 3, 4 ],
    [ 4, 5, 6, 1, 2, 3 ],
    [ 3, 4, 5, 6, 1, 2 ],
    [ 2, 3, 4, 5, 6, 1 ],
    [ 1, 2, 3, 4, 5, 6 ]
];

function waypointToIndex(currWP) {
    switch (currWP) {
        case 'r':
            return 0;
        case 'o':
            return 1;
        case 'y':
            return 2;
        case 'g':
            return 3;
        case 'b':
            return 4;
        case 'v':
            return 5;
        default:
            console.error("Error: unexpected character");
            return -1;
    }
}

sortedInput = input.split('').sort((a, b) => {
    indexA = waypoints[0][waypointToIndex(a)];
    indexB = waypoints[0][waypointToIndex(b)];
    if (indexA > indexB) {
        return -1;
    } else if (indexB < indexA) {
        return 1;
    }
    return 0;
}).join('')

console.log(sortedInput);

let currWP = 'r';
let distance = 0;

for (char of sortedInput) {
    let i = waypointToIndex(currWP);
    if (i < 0) {
        console.error("invalid index returned");
    }

    let j = waypointToIndex(char);
    if (j < 0) {
        console.error("invalid index returned");
    }

    distance += waypoints[ i ][ j ];
    currWP = char;
}

console.log(distance);