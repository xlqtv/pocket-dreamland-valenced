
import { React, ReactNative as RN } from "@valenced/react"
import { lookupModule } from "@valenced/modules/finders"
import { withProps } from "@valenced/modules/finders/filters"

const h = React.createElement
const A = RN.Animated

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

// ♡ Infinite animations ♡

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

    const first = timing(
      data.duration * (1 - phase)
    )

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
  }, data.points.map(([x, y]: number[], i: number) =>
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
  ))
}

function HeartPreview() {
  const { width, height } = RN.useWindowDimensions()

  return h(RN.View, {
    pointerEvents: "none",
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    style: {
      ...RN.StyleSheet.absoluteFillObject,
      overflow: "hidden"
    }
  }, hearts.map((data, i) =>
    h(HeartLayer, {
      key: i,
      data,
      width,
      height
    })
  ))
}

// ♡ Portal discovery ♡

function findPortalModule() {
  const [module] = lookupModule(
    withProps("Portal"),
    {
      cached: false,
      returnNamespace: true,
      initialize: false
    }
  )

  return module as any
}

function diagnoseOverlay() {
  const results: string[] = []

  const targets = [
    "PortalHost",
    "PortalProvider",
    "Portal",
    "usePortal",
    "addPortal",
    "removePortal"
  ]

  for (const name of targets) {
    try {
      const [module] = lookupModule(
        withProps(name),
        {
          cached: false,
          returnNamespace: true,
          initialize: false
        }
      )

      results.push(
        name + ": " + (module ? "FOUND" : "Not found")
      )
    } catch {
      results.push(name + ": Lookup failed")
    }
  }

  RN.Alert.alert(
    "Dreamland Overlay Diagnostic",
    results.join("\n")
  )
}

// ♡ Catch portal rendering errors ♡

class PortalBoundary extends React.Component<any, any> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: any) {
    console.log("Dreamland portal error", error)

    RN.Alert.alert(
      "Dreamland Portal Error",
      String(error)
    )
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

// ♡ Single non-interactive test heart ♡

function PortalHeart() {
  return h(RN.View, {
    pointerEvents: "none",
    accessible: false,
    style: {
      ...RN.StyleSheet.absoluteFillObject,
      zIndex: 999,
      alignItems: "flex-end",
      paddingTop: 100,
      paddingRight: 25
    }
  },

    h(RN.Text, {
      style: {
        color: "#ffffff",
        fontSize: 40
      }
    }, "♡")
  )
}

// ♡ Plugin settings ♡

function SettingsComponent() {
  const [visible, setVisible] = React.useState(false)
  const [portal, setPortal] = React.useState<any>(null)

  function startPortalTest() {
    try {
      const module = findPortalModule()

      const Portal =
        module?.Portal ??
        module?.default?.Portal

      if (!Portal) {
        throw new Error("Portal component unavailable")
      }

      setPortal({ Component: Portal })

    } catch (error) {
      RN.Alert.alert(
        "Dreamland Portal Error",
        String(error)
      )
    }
  }

  return h(RN.View, {
    style: {
      flex: 1,
      padding: 20
    }
  },

    h(RN.Text, {
      style: {
        color: "#ffffff",
        fontSize: 22,
        marginBottom: 10
      }
    }, "♡ Pocket Dreamland V1.0.6"),

    h(RN.Text, {
      style: {
        color: "#cccccc",
        fontSize: 15,
        marginBottom: 20
      }
    }, "Floating Hearts — Portal Edition"),

    h(RN.Button, {
      title: "Start floating hearts ♡",
      onPress: () => setVisible(true)
    }),

    h(RN.View, {
      style: { height: 15 }
    }),

    h(RN.Button, {
      title: portal
        ? "Stop portal test"
        : "Test global portal ♡",

      onPress: () => {
        if (portal) {
          setPortal(null)
        } else {
          startPortalTest()
        }
      }
    }),

    h(RN.View, {
      style: { height: 15 }
    }),

    h(RN.Button, {
      title: "Find global overlay host",
      onPress: diagnoseOverlay
    }),

    h(RN.Text, {
      style: {
        color: "#aaaaaa",
        fontSize: 13,
        marginTop: 20,
        lineHeight: 22
      }
    }, "♡ 72 original floating hearts\n♡ Infinite animations\n♡ Experimental portal test\n♡ No navigation patches"),

    portal ? h(
      PortalBoundary,
      null,
      h(portal.Component, {
        name: "pocket-dreamland-test"
      }, h(PortalHeart))
    ) : null,

    h(RN.Modal, {
      visible,
      transparent: true,
      animationType: "none",
      onRequestClose: () => setVisible(false)
    },

      h(RN.View, {
        style: { flex: 1 }
      },

        visible ? h(HeartPreview) : null,

        h(RN.View, {
          style: {
            position: "absolute",
            bottom: 40,
            left: 20,
            right: 20
          }
        },

          h(RN.Button, {
            title: "Stop floating hearts",
            onPress: () => setVisible(false)
          })
        )
      )
    )
  )
}

export default plugin({
  SettingsComponent,

  start() {
    console.log("Pocket Dreamland V1.0.6 loaded")
  },

  stop() {
    console.log("Pocket Dreamland stopped")
  }
})
