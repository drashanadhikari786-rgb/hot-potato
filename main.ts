let timer = 0
input.onButtonPressed(Button.AB, function () {
    timer = randint(5, 20)
    basic.showIcon(IconNames.Chessboard)
    while (timer > 0) {
        timer += -1
        basic.pause(1000)
        led.toggle(2, 2)
    }
    basic.showIcon(IconNames.Sad)
})
