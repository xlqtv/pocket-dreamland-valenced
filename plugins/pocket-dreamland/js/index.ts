import { ReactNavigationNative } from "@valenced/externals/react-navigation"
import { React, ReactNative as RN } from "@valenced/react"
import { after } from "@valenced/patcher"
import { lookupModule } from "@valenced/modules/finders"
import { withProps } from "@valenced/modules/finders/filters"

const h = React.createElement
const A = RN.Animated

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

let enabled = false
let unpatch: (() => void) | undefined

const listeners = new Set<(value: boolean) => void>()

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

function Overlay() {
  React.useEffect(() => {
  RN.Alert.alert("Dreamland Debug", "Overlay mounted!")
}, [])
  const [visible, setVisible] = React.useState(enabled)
  const { width, height } = RN.useWindowDimensions()

  React.useEffect(() => {
    listeners.add(setVisible)
    setVisible(enabled)

    return () => {
      listeners.delete(setVisible)
    }
  }, [])

  if (!visible) return null

  return h(RN.View, {
    pointerEvents: "none",
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
    style: {
      ...RN.StyleSheet.absoluteFillObject,
      zIndex: 999,
      elevation: 999,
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

let retryTimer: ReturnType<typeof setTimeout> | undefined

function installOverlay(attempt = 0) {
  if (!enabled || unpatch) return

  try {
    const options = {
      cached: false,
      returnNamespace: true,
      initialize: false
    }

    const [base] = lookupModule(
      withProps("BaseNavigationContainer"),
      options
    )

    const [nav] = lookupModule(
      withProps("NavigationContainer"),
      options
    )

    const candidates = [
      (base as any)?.BaseNavigationContainer,
      (base as any)?.default?.BaseNavigationContainer,
      (nav as any)?.NavigationContainer,
      (nav as any)?.default?.NavigationContainer,
      ReactNavigationNative.NavigationContainer
    ]

    const container = candidates
      .flatMap(c => [c, c?.type])
      .find(c => typeof c?.render === "function")

    if (!container) {
      throw new Error("Navigation container not ready")
    }

    unpatch = after(container, "render", (args, result) => {
      if (!enabled ||
          !React.isValidElement(result) ||
          args[0]?.independent) {
        return result
      }

      return h(RN.View, {
        style: { flex: 1 }
      }, result, h(Overlay))
    })

    listeners.forEach(fn => fn(true))

    RN.Alert.alert(
      "Dreamland Debug",
      "Navigation hook installed! ♡"
    )

  } catch (error) {
    if (attempt < 10 && enabled) {
      retryTimer = setTimeout(() => {
        installOverlay(attempt + 1)
      }, 1500)
    } else {
      RN.Alert.alert(
        "Dreamland Debug",
        String(error)
      )
    }
  }
}

export default plugin({
  start() {
    enabled = true
    installOverlay()
  },

  stop() {
    enabled = false
    clearTimeout(retryTimer)
    listeners.forEach(fn => fn(false))
    unpatch?.()
    unpatch = undefined
  }
})
