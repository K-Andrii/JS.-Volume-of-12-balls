"use strict";

//In m
const AMOUNT_BALLS = 12;
const OUTER_DIAMETER_SMALLEST_BALL = 0.5;
const THICKNESS_BALL = 0.01;
let totalVolumes = 0;

let currentInnerDiameter = OUTER_DIAMETER_SMALLEST_BALL - (THICKNESS_BALL * 2);
for (let i = 1; i <= AMOUNT_BALLS; i++) {
    totalVolumes+= (Math.PI * (currentInnerDiameter ** 3)) / 6;

    currentInnerDiameter += THICKNESS_BALL * 2;
}

console.log(totalVolumes);