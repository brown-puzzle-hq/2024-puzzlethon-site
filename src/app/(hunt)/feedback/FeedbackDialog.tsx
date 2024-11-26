import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";
import { FormattedTime } from "~/lib/time";

export default function FeedbackDialog({
  feedbackList,
}: {
  feedbackList: { id: number; description: string; timestamp: Date }[];
}) {
  if (feedbackList.length > 0) {
    return (
      <Alert className="mt-7 bg-slate-100">
        {feedbackList.map((e, index) => (
          <AlertDescription key={e.id} className="overflow-hidden break-words">
            {index != 0 && <br />}
            <p className="whitespace-normal">
              <strong>
                <FormattedTime time={e.timestamp} />
              </strong>
              : {e.description}
            </p>
          </AlertDescription>
        ))}
      </Alert>
    );
  }

  return;
}
