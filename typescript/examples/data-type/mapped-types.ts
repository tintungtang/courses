type ReadonlyPartial<T> = {
  readonly [K in keyof T]?: T[K];
};

type Course = {
  id: number;
  title: string;
  durationInHours: number;
  isPublished: boolean;
};

const courseDraft: ReadonlyPartial<Course> = {
  title: "TypeScript Basics",
  durationInHours: 4,
};

console.log(courseDraft);

// Every property is optional because of the "?" modifier.
const emptyDraft: ReadonlyPartial<Course> = {};

console.log(emptyDraft);

// Every property is readonly because of the "readonly" modifier.
// courseDraft.title = "Advanced TypeScript"; // Error: cannot assign to readonly property

function publishCourse(course: Course): Course {
  return {
    ...course,
    isPublished: true,
  };
}

const publishedCourse = publishCourse({
  id: 1,
  title: "Mapped Types",
  durationInHours: 2,
  isPublished: false,
});

console.log(publishedCourse);
