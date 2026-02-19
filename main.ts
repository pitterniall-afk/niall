function grearmeteorito () {
    meteorito = game.createSprite(randint(0, 4), 0)
    for (let index = 0; index < 4; index++) {
        basic.pause(200)
        meteorito.change(LedSpriteProperty.Y, 1)
    }
}
input.onButtonPressed(Button.A, function () {
    nave.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    nave.change(LedSpriteProperty.X, 1)
})
let meteorito: game.LedSprite = null
let nave: game.LedSprite = null
nave = game.createSprite(2, 4)
let puntos = 0
grearmeteorito()
basic.forever(function () {
    if (meteorito.isTouching(nave)) {
        game.setScore(puntos)
        game.gameOver()
    }
    if (meteorito.isTouchingEdge()) {
        puntos += 1
        meteorito.delete()
        grearmeteorito()
    }
})
