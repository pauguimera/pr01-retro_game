def on_up_pressed():
    animation.run_image_animation(vaquero,
        [img("""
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
                """),
            img("""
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
                """)],
        150,
        True)
controller.up.on_event(ControllerButtonEvent.PRESSED, on_up_pressed)

def on_down_released():
    animation.stop_animation(animation.AnimationTypes.ALL, vaquero)
    vaquero.set_image(img("""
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
        """))
controller.down.on_event(ControllerButtonEvent.RELEASED, on_down_released)

def on_left_pressed():
    animation.run_image_animation(vaquero,
        [img("""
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
                """),
            img("""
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
                """)],
        150,
        True)
controller.left.on_event(ControllerButtonEvent.PRESSED, on_left_pressed)

def on_right_released():
    animation.stop_animation(animation.AnimationTypes.ALL, vaquero)
    vaquero.set_image(img("""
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
        """))
controller.right.on_event(ControllerButtonEvent.RELEASED, on_right_released)

def on_left_released():
    animation.stop_animation(animation.AnimationTypes.ALL, vaquero)
    vaquero.set_image(img("""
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
        """))
controller.left.on_event(ControllerButtonEvent.RELEASED, on_left_released)

def on_right_pressed():
    animation.run_image_animation(vaquero,
        [img("""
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
                """),
            img("""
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
                """)],
        150,
        True)
controller.right.on_event(ControllerButtonEvent.PRESSED, on_right_pressed)

def on_up_released():
    animation.stop_animation(animation.AnimationTypes.ALL, vaquero)
    vaquero.set_image(img("""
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
        """))
controller.up.on_event(ControllerButtonEvent.RELEASED, on_up_released)

def on_down_pressed():
    animation.run_image_animation(vaquero,
        [img("""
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
                """),
            img("""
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
                """)],
        150,
        True)
controller.down.on_event(ControllerButtonEvent.PRESSED, on_down_pressed)

vaquero: Sprite = None
vaquero = sprites.create(img("""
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
        """),
    SpriteKind.player)
controller.move_sprite(vaquero, 80, 80)