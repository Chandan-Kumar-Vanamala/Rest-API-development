package au.com.telstra.simcardactivator;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/customer")
public class CustomerController {

    private final ActuatorClient actuatorClient;

    public CustomerController(ActuatorClient actuatorClient) {
        this.actuatorClient = actuatorClient;
    }

    @PostMapping
    public ResponseEntity<BooleanResponse> receiveCustomer(@RequestBody CustomerDTO customerDTO) {
        System.out.println("This is Customer service (the entry point) Received Customer" + customerDTO.getIccid());

        if (customerDTO.getIccid() == null || customerDTO.getIccid().isBlank()) {
            return ResponseEntity.badRequest().body(new BooleanResponse(false));
        }

        return actuatorClient.notify(customerDTO);
    }
}
