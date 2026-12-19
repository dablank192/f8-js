const score = 2;
const absentDay = 2;

if(score < 0 || score > 10){
    console.log("Điểm không hợp lệ")
}


if(score >= 9 && absentDay <= 2) {
    console.log("Xếp loại: Xuất sắc");
    console.log("Được nhận học bổng")
}
else if(score >= 9){
    console.log("Xếp loại: Xuất sắc");
}
else if(score >= 8 && absentDay <= 2) {
    console.log("Xếp loại: Giỏi");
    console.log("Được nhận học bổng")
}
else if(score >= 8 && score < 9){
    console.log("Xếp loại: Giỏi");
}
else if(score >= 6.5 && score < 8){
    console.log("Xếp loại: Khá");
}
else if(score >= 5 && score < 6.5){
    console.log("Xếp loại: Trung bình");
}
else{
    console.log("Xếp loại: Yếu");
}

