
import { React, ReactNative as RN } from "@valenced/react"
import { lookupModule } from "@valenced/modules/finders"
import { withProps } from "@valenced/modules/finders/filters"

const h = React.createElement
const A = RN.Animated
const PORTAL_NAME = "pocket-dreamland-hearts"

let removeOverlay: (() => void) | null = null
let active = false
let nextBurst = 0

const listeners = new Set<() => void>()
const burstListeners = new Set<(burst: any) => void>()

function notify() {
  listeners.forEach(fn => fn())
}

function useActive() {
  const [value, setValue] = React.useState(active)

  React.useEffect(() => {
    const listener = () => setValue(active)
    listeners.add(listener)
    listener()

    return () => {
      listeners.delete(listener)
    }
  }, [])

  return value
}

// ♡ Original 72 floating hearts ♡

const hearts = [
  {
    g: "♥", size: 12, duration: 4000, phase: 2000,
    points: [[5,12],[17,38],[28,72],[39,18],[47,86],[58,43],[69,9],[78,65],[88,28],[94,91],[12,57],[53,64]],
    path: [[0,0,20],[.35,5,-5],[.65,-4,-25],[1,8,-55]],
    opacity: [[0,0],[.15,.8],[.65,.7],[.85,.6],[1,0]]
  },
  {
    g: "♡", size: 21, duration: 5000, phase: 3000,
    points: [[8,32],[19,81],[31,11],[42,54],[54,93],[63,24],[73,48],[82,77],[92,15],[25,62],[46,29],[67,85]],
    path: [[0,3,30],[.4,-6,-10],[.7,5,-30],[1,-8,-60]],
    opacity: [[0,0],[.15,.75],[.7,.65],[1,0]]
  },
  {
    g: "♥", size: 27, duration: 6000, phase: 4000,
    points: [[11,19],[23,46],[35,88],[49,32],[61,70],[74,13],[85,56],[96,83],[16,94],[56,8],[79,39],[38,67]],
    path: [[0,-4,15],[.35,7,-15],[.65,-5,-35],[1,9,-65]],
    opacity: [[0,0],[.15,.6],[.65,.7],[1,0]]
  },
  {
    g: "♡", size: 10, duration: 3000, phase: 1000,
    points: [[3,49],[14,24],[26,95],[37,37],[48,15],[59,79],[71,53],[83,6],[93,69],[21,73],[65,34],[90,45]],
    path: [[0,0,25],[.4,-8,-10],[.75,6,-40],[1,-4,-70]],
    opacity: [[0,0],[.1,.9],[.75,.8],[1,0]]
  },
  {
    g: "♥", size: 18, duration: 4500, phase: 3000,
    points: [[7,83],[18,14],[29,55],[41,96],[52,38],[64,61],[76,25],[87,89],[97,47],[33,22],[45,76],[81,58]],
    path: [[0,4,20],[.3,-5,0],[.65,8,-35],[1,-7,-60]],
    opacity: [[0,0],[.15,.85],[.65,.7],[1,0]]
  },
  {
    g: "♡", size: 32, duration: 5500, phase: 2000,
    points: [[9,65],[22,28],[34,79],[43,12],[55,51],[66,92],[77,36],[89,73],[95,21],[15,42],[50,84],[72,17]],
    path: [[0,-3,30],[.4,9,-5],[.7,-7,-35],[1,4,-65]],
    opacity: [[0,0],[.15,.6],[.7,.65],[1,0]]
  }
]

// ♡ Infinite floating animations ♡

function HeartLayer({ data, width, height }: any) {
  const phase = data.phase / data.duration
  const p = React.useRef(new A.Value(phase)).current

  React.useEffect(() => {
    let stopped = false
    let loop: any

    p.setValue(phase)

    const timing = (duration: number) =>
      A.timing(p, {
        toValue: 1,
        duration,
        easing: RN.Easing.linear,
        useNativeDriver: true,
        isInteraction: false
      })

    const first = timing(data.duration * (1 - phase))

    first.start(({ finished }) => {
      if (!finished || stopped) return

      p.setValue(0)
      loop = A.loop(timing(data.duration))
      loop.start()
    })

    return () => {
      stopped = true
      first.stop()
      loop?.stop()
      p.stopAnimation()
    }
  }, [p])

  const interpolate = (
    points: number[][],
    column: number,
    scale = 1
  ) => p.interpolate({
    inputRange: points.map(v => v[0]),
    outputRange: points.map(v => v[column] * scale)
  })

  return h(A.View, {
    pointerEvents: "none",
    style: {
      ...RN.StyleSheet.absoluteFillObject,
      opacity: interpolate(data.opacity, 1),
      transform: [
        {
          translateX: interpolate(
            data.path, 1, width / 100
          )
        },
        {
          translateY: interpolate(
            data.path, 2, height / 100
          )
        }
      ]
    }
  },

    data.points.map(
      ([x, y]: number[], i: number) =>
        h(RN.Text, {
          key: i,
          allowFontScaling: false,
          style: {
            position: "absolute",
            left: x * width / 100,
            top: y * height / 100,
            color: "#ffffff",
            fontSize: data.size,
            includeFontPadding: false
          }
        }, data.g + "\uFE0E")
    )
  )
}

// ♡ Heart explosion engine ♡

function emitBurst(x = 0.5, y = 0.5) {
  const burst = {
    id: ++nextBurst,
    x,
    y,
    particles: Array.from(
      { length: 18 },
      (_, i) => ({
        glyph: i % 2 ? "♡" : "♥",
        size: 10 + Math.random() * 18,
        angle: i * Math.PI * 2 / 18,
        distance: 45 + Math.random() * 80
      })
    )
  }

  burstListeners.forEach(fn => fn(burst))
}

function HeartBurst({
  burst,
  width,
  height,
  onDone
}: any) {
  const p = React.useRef(new A.Value(0)).current

  React.useEffect(() => {
    let stopped = false

    const animation = A.timing(p, {
      toValue: 1,
      duration: 1000,
      easing: RN.Easing.out(RN.Easing.cubic),
      useNativeDriver: true,
      isInteraction: false
    })

    animation.start(({ finished }) => {
      if (finished && !stopped) {
        onDone(burst.id)
      }
    })

    return () => {
      stopped = true
      animation.stop()
      p.stopAnimation()
    }
  }, [p])

  return h(RN.View, {
    pointerEvents: "none",
    style: RN.StyleSheet.absoluteFillObject
  },

    burst.particles.map(
      (particle: any, i: number) => {
        const dx =
          Math.cos(particle.angle) *
          particle.distance

        const dy =
          Math.sin(particle.angle) *
          particle.distance

        return h(A.Text, {
          key: i,
          allowFontScaling: false,
          style: {
            position: "absolute",
            left: burst.x * width -
              particle.size / 2,
            top: burst.y * height -
              particle.size / 2,
            fontSize: particle.size,
            color: "#ffffff",
            includeFontPadding: false,

            opacity: p.interpolate({
              inputRange: [0, .4, 1],
              outputRange: [1, .8, 0]
            }),

            transform: [
              {
                translateX: p.interpolate({
                  inputRange: [0, .4, 1],
                  outputRange: [0, dx, dx * 1.5]
                })
              },
              {
                translateY: p.interpolate({
                  inputRange: [0, .4, 1],
                  outputRange: [0, dy, dy * 1.5 + 25]
                })
              },
              {
                scale: p.interpolate({
                  inputRange: [0, .4, 1],
                  outputRange: [.4, 1.1, .3]
                })
              }
            ]
          }
        }, particle.glyph + "\uFE0E")
      }
    )
  )
}

// ♡ Combined global overlay ♡

function HeartOverlay({
  explosions = true
}: any) {
  const { width, height } =
    RN.useWindowDimensions()

  const [bursts, setBursts] =
    React.useState<any[]>([])

  React.useEffect(() => {
    if (!explosions) return

    const listener = (burst: any) => {
      setBursts(old => [
        ...old.slice(-3),
        burst
      ])
    }

    burstListeners.add(listener)

    return () => {
      burstListeners.delete(listener)
    }
  }, [explosions])

  function removeBurst(id: number) {
    setBursts(old =>
      old.filter(b => b.id !== id)
    )
  }

  return h(RN.View, {
    pointerEvents: "none",
    accessible: false,
    importantForAccessibility:
      "no-hide-descendants",

    style: {
      ...RN.StyleSheet.absoluteFillObject,
      zIndex: 999,
      overflow: "hidden"
    }
  },

    hearts.map((data, i) =>
      h(HeartLayer, {
        key: "heart-" + i,
        data,
        width,
        height
      })
    ),

    bursts.map(burst =>
      h(HeartBurst, {
        key: "burst-" + burst.id,
        burst,
        width,
        height,
        onDone: removeBurst
      })
    )
  )
}

// ♡ Working portal connection ♡

function findPortalHook() {
  const [module] = lookupModule(
    withProps("usePortal"),
    {
      cached: false,
      returnNamespace: true,
      initialize: false
    }
  )

  const mod = module as any

  const hook = [
    mod?.usePortal,
    mod?.default?.usePortal
  ].find(
    candidate =>
      typeof candidate === "function"
  )

  if (!hook) {
    throw new Error(
      "Dreamland portal hook unavailable."
    )
  }

  return hook
}

function stopHearts() {
  try {
    if (removeOverlay) {
      removeOverlay()
    }
  } finally {
    removeOverlay = null
    active = false
    notify()
  }
}

// ♡ Error protection ♡

class PortalBoundary extends React.Component<any, any> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: any) {
    console.log(
      "Dreamland portal error",
      error
    )

    RN.Alert.alert(
      "Dreamland Error",
      String(error)
    )
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

// ♡ Portal controls ♡

function PortalControls({ usePortal }: any) {
  const api = usePortal("root")
  const running = useActive()

  const ready =
    typeof api?.addPortal === "function" &&
    typeof api?.removePortal === "function"

  function toggleHearts() {
    try {
      if (active) {
        stopHearts()
        return
      }

      if (!ready) {
        throw new Error(
          "Portal API unavailable."
        )
      }

      stopHearts()

      removeOverlay = () => {
        api.removePortal(PORTAL_NAME)
      }

      api.addPortal(
        PORTAL_NAME,
        h(
          PortalBoundary,
          null,
          h(HeartOverlay, {
            explosions: true
          })
        )
      )

      active = true
      notify()

    } catch (error) {
      try {
        stopHearts()
      } catch {}

      RN.Alert.alert(
        "Dreamland Error",
        String(error)
      )
    }
  }

  return h(RN.View, null,

    h(RN.Text, {
      style: {
        color: running
          ? "#85e6ad"
          : "#aaaaaa",
        fontSize: 15,
        marginVertical: 15
      }
    },

      running
        ? "♡ Floating hearts registered"
        : "♡ Floating hearts inactive"
    ),

    h(RN.Button, {
      title: running
        ? "Disable global hearts ♡"
        : "Enable global hearts ♡",
      disabled: !ready,
      onPress: toggleHearts
    }),

    h(RN.View, {
      style: { height: 20 }
    }),

    h(RN.Button, {
      title: "Test heart explosion ♡",
      disabled: !running,
      onPress: () => emitBurst(.5, .5)
    }),

    h(RN.Text, {
      style: {
        color: "#aaaaaa",
        marginTop: 10,
        fontSize: 13
      }
    },

      ready
        ? "♡ Global portal ready"
        : "Portal unavailable"
    )
  )
}

// ♡ NEW: Touch Diagnostic ♡

function TouchDiagnostic() {
  const [result, setResult] =
    React.useState("Tap the test area ♡")

  const [count, setCount] =
    React.useState(0)

  const lastTap = React.useRef(0)

  function checkInterfaces() {
    const names = [
      "UIManager",
      "Pressable",
      "DeviceEventEmitter",
      "NativeEventEmitter",
      "TouchableOpacity",
      "TouchableWithoutFeedback",
      "View"
    ]

    const report = names.map(name =>
      name + ": " +
      ((RN as any)[name]
        ? "FOUND"
        : "NOT FOUND")
    ).join("\n")

    RN.Alert.alert(
      "♡ Dreamland Touch Diagnostic",
      report
    )
  }

  function handleTouch(event: any) {
    const {
      pageX,
      pageY,
      locationX,
      locationY
    } = event.nativeEvent

    const now = Date.now()
    const ready =
      now - lastTap.current >= 5000

    setCount(old => old + 1)

    let status = "♡ Cooldown active"

    if (!active) {
      status = "♡ Enable global hearts first"

    } else if (
      !Number.isFinite(pageX) ||
      !Number.isFinite(pageY)
    ) {
      status = "♡ Coordinates unavailable"

    } else if (ready) {
      const screen =
        RN.Dimensions.get("window")

      if (screen.width > 0 && screen.height > 0) {
        lastTap.current = now

        emitBurst(
          Math.max(0, Math.min(1,
            pageX / screen.width
          )),
          Math.max(0, Math.min(1,
            pageY / screen.height
          ))
        )

        status = "♡ Explosion triggered"
      }
    }

    setResult(
      "Screen X: " + pageX + "\n" +
      "Screen Y: " + pageY + "\n" +
      "Local X: " + locationX + "\n" +
      "Local Y: " + locationY + "\n" +
      status
    )
  }

  return h(RN.View, {
    style: {
      marginVertical: 20
    }
  },

    h(RN.Button, {
      title: "Touch Diagnostic ♡",
      onPress: checkInterfaces
    }),

    h(RN.View, {
      onTouchStart: handleTouch,

      style: {
        height: 180,
        marginTop: 15,
        borderWidth: 1,
        borderColor: "#ffffff",
        borderRadius: 15,
        backgroundColor: "#000000",
        alignItems: "center",
        justifyContent: "center"
      }
    },

      h(RN.View, {
        pointerEvents: "none",
        style: {
          alignItems: "center"
        }
      },

        h(RN.Text, {
          style: {
            color: "#ffffff",
            fontSize: 32
          }
        }, "♡"),

        h(RN.Text, {
          style: {
            color: "#ffffff",
            fontSize: 14
          }
        }, "Tap anywhere in this box")
      )
    ),

    h(RN.Text, {
      style: {
        color: "#ffffff",
        marginTop: 15,
        lineHeight: 23
      }
    }, "Touches: " + count + "\n" + result)
  )
}

// ♡ Plugin settings ♡

function SettingsComponent() {
  const [visible, setVisible] =
    React.useState(false)

  const [portal, setPortal] =
    React.useState<any>(null)

  function connectPortal() {
    try {
      const hook = findPortalHook()
      setPortal({ hook })

    } catch (error) {
      RN.Alert.alert(
        "Dreamland Portal Error",
        String(error)
      )
    }
  }

  function emergencyStop() {
    setVisible(false)

    try {
      stopHearts()

    } catch (error) {
      RN.Alert.alert(
        "Dreamland Cleanup Error",
        String(error)
      )
    }
  }

  return h(RN.ScrollView, {
    contentContainerStyle: {
      padding: 20
    }
  },

    h(RN.Text, {
      style: {
        color: "#ffffff",
        fontSize: 22,
        marginBottom: 10
      }
    }, "♡ Pocket Dreamland V1.0.10"),

    h(RN.Text, {
      style: {
        color: "#cccccc",
        fontSize: 15,
        marginBottom: 25
      }
    }, "Touch Diagnostic Edition"),

    h(RN.Button, {
      title: "Connect global portal ♡",
      onPress: connectPortal
    }),

    portal ? h(
      PortalBoundary,
      null,
      h(PortalControls, {
        usePortal: portal.hook
      })
    ) : null,

    h(TouchDiagnostic),

    h(RN.Button, {
      title: "Preview floating hearts ♡",
      onPress: () => setVisible(true)
    }),

    h(RN.View, {
      style: { height: 20 }
    }),

    h(RN.Button, {
      title: "Stop all Dreamland effects",
      onPress: emergencyStop
    }),

    h(RN.Text, {
      style: {
        color: "#aaaaaa",
        fontSize: 13,
        marginTop: 25,
        lineHeight: 24
      }
    },

      "♡ 72 original floating hearts\n" +
      "♡ Infinite animations\n" +
      "♡ 18-particle heart explosions\n" +
      "♡ Filled and outlined hearts\n" +
      "♡ Automatic particle cleanup\n" +
      "♡ Global portal overlay\n" +
      "♡ Manual explosion test\n" +
      "♡ Touch coordinate diagnostic\n" +
      "♡ Five-second test area cooldown\n" +
      "♡ No navigation patches"
    ),

    h(RN.Modal, {
      visible,
      transparent: true,
      animationType: "none",

      onRequestClose: () =>
        setVisible(false)
    },

      h(RN.View, {
        style: { flex: 1 }
      },

        visible ? h(HeartOverlay, {
          explosions: false
        }) : null,

        h(RN.View, {
          style: {
            position: "absolute",
            bottom: 40,
            left: 20,
            right: 20
          }
        },

          h(RN.Button, {
            title: "Close preview",
            onPress: () =>
              setVisible(false)
          })
        )
      )
    )
  )
}

// ♡ Plugin lifecycle ♡

export default plugin({
  SettingsComponent,

  start() {
    console.log(
      "Pocket Dreamland V1.0.10 loaded"
    )
  },

  stop() {
    try {
      stopHearts()

    } catch (error) {
      console.log(
        "Dreamland cleanup error",
        error
      )
    }

    console.log(
      "Pocket Dreamland stopped"
    )
  }
})
