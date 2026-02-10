function CalculateKE() {
    const m = Number(document.getElementById("mass").value);
    const v = Number(document.getElementById("velocity").value);
    const c = 2.9978e8;
    if (v>= c) {
        document.getElementById("result").innerHTML = "velocity must be less than the speed of light."; 
       return;
       
    }
    const factor = 1/Math.sqrt(1(-v*v)/(c*c) );
    const KE = (factor -1) *m*c*c;

    document.getElementById("result").innerHTML ="Relativistic Kenitic Energy:" + KE.toExponential(3)+"J"

}