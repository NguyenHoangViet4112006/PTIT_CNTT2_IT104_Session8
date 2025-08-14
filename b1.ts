enum weekDays{
    Monday= "Thu hai",
    Tuesday= "Thu ba",
    Wensday= "Thu tu",
    Thusday= "Thu nam",
    Friday= "Thu sau",
    Satuday= "Thu bay",
    Sunday="Chu nhat"
}
for(const day in weekDays){
    console.log(weekDays[day as keyof typeof weekDays]);
}