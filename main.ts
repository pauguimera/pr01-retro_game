controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    vaquero,
    [img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f e e e e e e f . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f d d d d d d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 2 2 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . c f e e e e e e e e e e f . . 
        . c f 8 8 8 8 f f 8 8 8 8 f . . 
        . c f 8 8 8 f . . f 8 8 8 f . . 
        . . f f f f f . . f e e e f . . 
        . . . . . . . . . f f f f f . . 
        `,img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f e e e e e e f . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f d d d d d d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 2 2 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . c f e e e e e e e e e e f . . 
        . c f 8 8 8 8 f f 8 8 8 8 f . . 
        . c f 8 8 8 f . . f 8 8 8 f . . 
        . . f e e e f . . f f f f f . . 
        . . f f f f f . . . . . . . . . 
        `],
    150,
    true
    )
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    animation.stopAnimation(animation.AnimationTypes.All, vaquero)
    vaquero.setImage(img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f d d d d d d f . . . . 
        . . . . f d f d d f d f . . . . 
        . . . . f d e e e e d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 5 5 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . . f e e e e 5 5 e e e e f c . 
        . . f 8 8 8 8 f f 8 8 8 8 f c . 
        . . f 8 8 8 f . . f 8 8 8 f c . 
        . . f e e e f . . f e e e f . . 
        . . f f f f f . . f f f f f . . 
        `)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    vaquero,
    [img`
        . . . . . . f f f f f f . . . . 
        . . . . . f e e e e e e f . . . 
        . . . . . f f f f f f f f . . . 
        . f f e e e e e e e e e e f f . 
        . f f f f f f f f f f f f f . . 
        . . . . f d d d d d d d f . . . 
        . . . . f d d f d d d d f . . . 
        . . . . f d e e e d d d f . . . 
        . . . . . f f 5 5 5 5 f f . . . 
        . . . . . f 2 2 2 2 2 2 f . . . 
        c c c c d 2 2 2 2 2 2 2 f . . . 
        . . . . c f e 5 e e e e f . . . 
        . . . . . f 8 8 8 8 8 8 f . . . 
        . . . . f 8 8 8 f f 8 8 8 f . . 
        . . . f e e f . . . . f e e f . 
        . . f f f f f . . . . f f f f f 
        `,img`
        . . . . . . f f f f f f . . . . 
        . . . . . f e e e e e e f . . . 
        . . . . . f f f f f f f f . . . 
        . f f e e e e e e e e e e f f . 
        . f f f f f f f f f f f f f . . 
        . . . . f d d d d d d d f . . . 
        . . . . f d d f d d d d f . . . 
        . . . . f d e e e d d d f . . . 
        . . . . . f f 5 5 5 5 f f . . . 
        . . . . . f 2 2 2 2 2 2 f . . . 
        c c c c d 2 2 2 2 2 2 2 f . . . 
        . . . . c f e 5 e e e e f . . . 
        . . . . . f 8 8 8 8 8 8 f . . . 
        . . . . . . f 8 8 8 8 f . . . . 
        . . . . . . f e e e e f . . . . 
        . . . . . f f f f f f f . . . . 
        `],
    150,
    true
    )
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    animation.stopAnimation(animation.AnimationTypes.All, vaquero)
    vaquero.setImage(img`
        . . . . f f f f f f . . . . . . 
        . . . f e e e e e e f . . . . . 
        . . . f f f f f f f f . . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f f . 
        . . . f d d d d d d d f . . . . 
        . . . f d d d d f d d f . . . . 
        . . . f d d d e e e d f . . . . 
        . . . f f 5 5 5 5 f f . . . . . 
        . . . f 2 2 2 2 2 2 f . . . . . 
        . . . f 2 2 2 2 2 2 2 d c c c c 
        . . . f e e e e 5 e f c . . . . 
        . . . f 8 8 8 8 8 8 f . . . . . 
        . . . f 8 8 f f 8 8 f . . . . . 
        . . . f e e f . f e e f . . . . 
        . . . f f f f f . f f f f f . . 
        `)
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    animation.stopAnimation(animation.AnimationTypes.All, vaquero)
    vaquero.setImage(img`
        . . . . . . f f f f f f . . . . 
        . . . . . f e e e e e e f . . . 
        . . . . . f f f f f f f f . . . 
        . f f e e e e e e e e e e f f . 
        . f f f f f f f f f f f f f . . 
        . . . . f d d d d d d d f . . . 
        . . . . f d d f d d d d f . . . 
        . . . . f d e e e d d d f . . . 
        . . . . . f f 5 5 5 5 f f . . . 
        . . . . . f 2 2 2 2 2 2 f . . . 
        c c c c d 2 2 2 2 2 2 2 f . . . 
        . . . . c f e 5 e e e e f . . . 
        . . . . . f 8 8 8 8 8 8 f . . . 
        . . . . . f 8 8 f f 8 8 f . . . 
        . . . . f e e f . f e e f . . . 
        . . f f f f f . f f f f f . . . 
        `)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    vaquero,
    [img`
        . . . . f f f f f f . . . . . . 
        . . . f e e e e e e f . . . . . 
        . . . f f f f f f f f . . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f f . 
        . . . f d d d d d d d f . . . . 
        . . . f d d d d f d d f . . . . 
        . . . f d d d e e e d f . . . . 
        . . . f f 5 5 5 5 f f . . . . . 
        . . . f 2 2 2 2 2 2 f . . . . . 
        . . . f 2 2 2 2 2 2 2 d c c c c 
        . . . f e e e e 5 e f c . . . . 
        . . . f 8 8 8 8 8 8 f . . . . . 
        . . f 8 8 8 f f 8 8 8 f . . . . 
        . f e e f . . . . f e e f . . . 
        f f f f f . . . . f f f f f . . 
        `,img`
        . . . . f f f f f f . . . . . . 
        . . . f e e e e e e f . . . . . 
        . . . f f f f f f f f . . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f f . 
        . . . f d d d d d d d f . . . . 
        . . . f d d d d f d d f . . . . 
        . . . f d d d e e e d f . . . . 
        . . . f f 5 5 5 5 f f . . . . . 
        . . . f 2 2 2 2 2 2 f . . . . . 
        . . . f 2 2 2 2 2 2 2 d c c c c 
        . . . f e e e e 5 e f c . . . . 
        . . . f 8 8 8 8 8 8 f . . . . . 
        . . . . f 8 8 8 8 f . . . . . . 
        . . . . f e e e e f . . . . . . 
        . . . . f f f f f f f . . . . . 
        `],
    150,
    true
    )
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    animation.stopAnimation(animation.AnimationTypes.All, vaquero)
    vaquero.setImage(img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f e e e e e e f . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f d d d d d d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 2 2 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . c f e e e e e e e e e e f . . 
        . c f 8 8 8 8 f f 8 8 8 8 f . . 
        . c f 8 8 8 f . . f 8 8 8 f . . 
        . . f e e e f . . f e e e f . . 
        . . f f f f f . . f f f f f . . 
        `)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    vaquero,
    [img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f d d d d d d f . . . . 
        . . . . f d f d d f d f . . . . 
        . . . . f d e e e e d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 5 5 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . . f e e e e 5 5 e e e e f c . 
        . . f 8 8 8 8 f f 8 8 8 8 f c . 
        . . f 8 8 8 f . . f 8 8 8 f c . 
        . . f f f f f . . f e e e f . . 
        . . . . . . . . . f f f f f . . 
        `,img`
        . . . . . f f f f f f . . . . . 
        . . . . f e e e e e e f . . . . 
        . . . . f f f f f f f f . . . . 
        . f f e e e e e e e e e e f f . 
        . . f f f f f f f f f f f f . . 
        . . . . f d d d d d d f . . . . 
        . . . . f d f d d f d f . . . . 
        . . . . f d e e e e d f . . . . 
        . . . f f 5 5 5 5 5 5 f f . . . 
        . . f 2 2 2 2 5 5 2 2 2 2 f . . 
        . f d 2 2 2 2 2 2 2 2 2 2 d f . 
        . . f e e e e 5 5 e e e e f c . 
        . . f 8 8 8 8 f f 8 8 8 8 f c . 
        . . f 8 8 8 f . . f 8 8 8 f c . 
        . . f e e e f . . f f f f f . . 
        . . f f f f f . . . . . . . . . 
        `],
    150,
    true
    )
})
let vaquero: Sprite = null
vaquero = sprites.create(img`
    . . . . . f f f f f f . . . . . 
    . . . . f e e e e e e f . . . . 
    . . . . f f f f f f f f . . . . 
    . f f e e e e e e e e e e f f . 
    . . f f f f f f f f f f f f . . 
    . . . . f d d d d d d f . . . . 
    . . . . f d f d d f d f . . . . 
    . . . . f d e e e e d f . . . . 
    . . . f f 5 5 5 5 5 5 f f . . . 
    . . f 2 2 2 2 5 5 2 2 2 2 f . . 
    . f d 2 2 2 2 2 2 2 2 2 2 d f . 
    . . f e e e e 5 5 e e e e f c . 
    . . f 8 8 8 8 f f 8 8 8 8 f c . 
    . . f 8 8 8 f . . f 8 8 8 f c . 
    . . f e e e f . . f e e e f . . 
    . . f f f f f . . f f f f f . . 
    `, SpriteKind.Player)
controller.moveSprite(vaquero, 80, 80)
