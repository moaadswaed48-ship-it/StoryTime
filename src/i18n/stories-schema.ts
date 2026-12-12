import type { PluralForms } from './plural'
/**
 * Words of the family side after sign-in: library, collections, storybook page, reader, film player, activity.
 * Part of the typed dictionaries (src/i18n/schema.ts → Dict.stories): a missing key in any language fails the
 * type check. Strings may hold {placeholders}, filled by fmt(). Same rules as schema.ts: Modern Standard Arabic,
 * parents addressed without assuming gender, Western digits.
 */
export type StoriesDict = {
  library: {
    whoIsReading: string
    whoIsReadingLead: string
    reading: string
    changeReader: string
    groupLegend: string
    continueTitle: string
    continuePage: string
    continueAction: string
    nothingStarted: string
    shelfLabel: string
    viewLegend: string
    viewShelf: string
    viewList: string
    prevBook: string
    nextBook: string
    openBook: string
    bookOf: string
    lockedBy: string
    emptyGroup: string
    myShelf: string
    myShelfEmpty: string
    addFavourite: string
    removeFavourite: string
    trialOpened: string
  }
  placeholder: {
    picture: string
  }
  doors: {
    legend: string
    read: string
    readHint: string
    listen: string
    listenHint: string
    watch: string
    watchHint: string
    do: string
    doHint: string
    testRecording: string
    noRecording: string
    /** On the cover of a book whose pictures are not drawn yet: said once, there only. */
    noPictures: string
    noFilm: string
    noActivity: string
    /** The one "on the way" card of a storybook page (panel 9 Dec, finding 3). */
    soonTitle: string
    soonBoth: string
    soonListen: string
    soonWatch: string
    hintTitle: string
    hintLead: string
    hintDismiss: string
    storyCredit: string
    authorCredit: string
    lockedTitle: string
    lockedLead: string
    backToLibrary: string
    progressRead: string
    progressWatched: string
    progressDone: string
  }
  reader: {
    bookLabel: string
    close: string
    textSize: string
    smaller: string
    larger: string
    pageOf: string
    prevPage: string
    nextPage: string
    listen: string
    pause: string
    autoFlip: string
    autoFlipHint: string
    on: string
    off: string
    theEnd: string
    readAgain: string
    /** The end page's warm close (panel 9 Dec, finding 9). */
    tryActivity: string
    theEndLead: string
    tapToListen: string
    loading: string
    pageError: string
    audioError: string
    noRecordingPage: string
    accessEndedTitle: string
    accessEndedLead: string
    devVoice: string
    testRecording: string
    /** On the button of a page whose words do not all fit and scroll (largest text on a small screen). */
    moreText: string
  }
  film: {
    label: string
    close: string
    notReady: string
    error: string
    captionsNote: string
    /** Labels for the player's own buttons (Media Chrome keys, see src/features/film/chrome-labels.ts). */
    chrome: {
      play: string
      pause: string
      enableCaptions: string
      disableCaptions: string
      captions: string
      enterFullscreen: string
      exitFullscreen: string
      mute: string
      unmute: string
      seek: string
      videoPlayer: string
      playbackTime: string
      loading: string
      timeOf: string
      remaining: string
      hour: string
      hours: string
      minute: string
      minutes: string
      second: string
      seconds: string
      networkError: string
      decodeError: string
      notSupported: string
      notLoaded: string
    }
  }
  activity: {
    label: string
    goal: string
    need: string
    steps: string
    step: string
    /** "About 10 minutes": one form per plural category of the language (src/i18n/plural.ts). */
    minutes: PluralForms
    safety: string
    forAdult: string
    inClass: string
    didIt: string
    done: string
    undo: string
    moving: string
    still: string
    print: string
    printNote: string
    /** One gentle line while an activity's pictures are not drawn (panel 9 Dec, finding 8). */
    picturesSoon: string
    readMore: string
    readLess: string
  }
  collections: {
    stories: string
    films: string
    activities: string
    legend: string
    allAges: string
    playHere: string
    openHere: string
    close: string
    toStorybook: string
    empty: string
    /** While no film exists: one calm card instead of a wall of "coming soon" rows. */
    filmsSoonTitle: string
    filmsSoonLead: string
    toStories: string
    toActivities: string
    /** Under the list of made films, once at least one exists: the rest are on the way (one line, not a wall). */
    filmsMoreSoon: string
  }
  settings: {
    title: string
    autoFlip: string
    captions: string
    saved: string
  }
  /** Teachers: classroom mode (one large screen or projector for a room of children). */
  classroom: {
    /** The switch's name. */
    mode: string
    /** One line under the switch: what it does. */
    modeHint: string
    leave: string
    fullscreen: string
    exitFullscreen: string
    /** Accessible name of the slim classroom bar. */
    bar: string
    /** The first card of an activity on the big screen: what the group needs. */
    getReady: string
    stepOf: string
    prevStep: string
    nextStep: string
    /** Heading of the notes under the big-screen activity (in a class, safety, the whole idea). */
    teacherNotes: string
    /** The classroom library when no trial or pass opens anything: a short note for the grown-up, never a wall of locked books. */
    nothingOpenTitle: string
    nothingOpenLead: string
    trialEndedLead: string
    /** A locked story on the class screen: no button to the passes, which are for grown-ups outside classroom mode. */
    lockedLead: string
  }
}
