package au.com.telstra.simcardactivator;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

@Service
public class ActuatorClient {

    private final RestTemplate restTemplate;
    private final String actuatorBaseUrl;

    public ActuatorClient(
        RestTemplate restTemplate,
        @Value("${actuator.base-url}") String actuatorBaseUrl
    ) {
        this.restTemplate = restTemplate;
        this.actuatorBaseUrl = actuatorBaseUrl;
    }

    public ResponseEntity<BooleanResponse> notify(CustomerDTO customerDTO) {
        String url = actuatorBaseUrl + "/actuate/customer";
        try {
            return restTemplate.postForEntity(url, customerDTO, BooleanResponse.class);
        } catch (HttpClientErrorException ex) {
            if (ex.getStatusCode() == HttpStatus.CONFLICT) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body(new BooleanResponse(false));
            }
            throw ex;
        }
    }
}
