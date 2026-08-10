function mixPaint(bucket1, bucket2) {
    
    const totalFullness = bucket1.fullness + bucket2.fullness;

    const r = Math.round((bucket1.color[0] * bucket1.fullness + bucket2.color[0] * bucket2.fullness) / totalFullness);
    const g = Math.round((bucket1.color[1] * bucket1.fullness + bucket2.color[1] * bucket2.fullness) / totalFullness);
    const b = Math.round((bucket1.color[2] * bucket1.fullness + bucket2.color[2] * bucket2.fullness) / totalFullness);

    return [r, g, b];
}